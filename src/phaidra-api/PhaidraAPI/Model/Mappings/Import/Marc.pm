package PhaidraAPI::Model::Mappings::Import::Marc;

use strict;
use warnings;
use v5.10;
use utf8;
use Switch;
use base qw/Mojo::Base/;

sub get_jsonld {
  my ($self, $c, $marcjson, $mapping) = @_;
  $mapping //= 'univie-default';

  return $self->_get_jsonld_univie($c, $marcjson) if $mapping eq 'univie-default';
  return $self->_get_jsonld_vetmeduni($c, $marcjson) if $mapping eq 'vetmeduni-default';

  return {
    alerts => [{type => 'error', msg => "Unknown MARC mapping: $mapping"}],
    status => 400
  };
}

sub available_mappings {
  return ['univie-default', 'vetmeduni-default'];
}

sub _get_jsonld_univie {
  my $self     = shift;
  my $c        = shift;
  my $marcjson = shift;

  my $res = {alerts => [], status => 200};

  my $jsonld = {};

  # Get the primary language for the record
  my $primary_language = _determine_language($marcjson);
  push @{$jsonld->{'dcterms:language'}}, $primary_language eq 'ger' ? 'deu' : $primary_language;

  # Process controlfields
  if (exists $marcjson->{controlfield}) {
    foreach my $field (@{$marcjson->{controlfield}}) {
      my $tag = $field->{'@tag'};

      if ($tag eq '009') {
        $jsonld->{'rdam:P30004'} = [
          { '@type'  => 'phaidra:acnumber',
            '@value' => $field->{'#text'}
          }
        ];
      }
    }
  }

  # Process datafields
  if (exists $marcjson->{datafield}) {
    foreach my $field (@{$marcjson->{datafield}}) {
      my $tag = $field->{'@tag'};

      # Title mapping (245)
      if ($tag eq '245') {
        $jsonld->{'dce:title'} = [];
        my $title = {
          '@type'        => 'bf:Title',
          'bf:mainTitle' => []
        };

        my $subtitle_text = '';
        foreach my $subfield (@{_ensure_array($field->{subfield})}) {
          if ($subfield->{'@code'} eq 'a') {
            my $main_title = {'@value' => _strip_article_signs($subfield->{'#text'})};
            $main_title->{'@language'} = $primary_language if defined $primary_language;
            push @{$title->{'bf:mainTitle'}}, $main_title;
          }
          elsif ($subfield->{'@code'} eq 'b') {
            $subtitle_text .= _strip_article_signs($subfield->{'#text'});
          }

          # Added in mapping v2026-09-14
          elsif ($subfield->{'@code'} eq 'n') {
            $subtitle_text .= ($subtitle_text ? '. ' : '') . _strip_article_signs($subfield->{'#text'});
          }

          # Added in mapping v2026-09-14
          elsif ($subfield->{'@code'} eq 'p') {
            $subtitle_text .= ($subtitle_text ? ', ' : '') . _strip_article_signs($subfield->{'#text'});
          }

          # Added in mapping v2026-09-14
          elsif ($subfield->{'@code'} eq 'c') {
            $jsonld->{'role:ctb'} //= [];
            push @{$jsonld->{'role:ctb'}},
              {
              '@type'       => 'schema:Person',
              'schema:name' => [{'@value' => $subfield->{'#text'}}]
              };
          }
        }

        if ($subtitle_text) {
          my $subtitle = {'@value' => $subtitle_text};
          $subtitle->{'@language'} = $primary_language if defined $primary_language;
          $title->{'bf:subtitle'}  = [$subtitle];
        }

        push @{$jsonld->{'dce:title'}}, $title;
      }

      # Added in mapping v2026-09-14
      # Edition statement mapping (250)
      elsif ($tag eq '250') {
        foreach my $subfield (@{_ensure_array($field->{subfield})}) {
          if ($subfield->{'@code'} eq 'a') {
            $jsonld->{'bibo:edition'} //= [];
            my $edition = {'@value' => $subfield->{'#text'}};
            $edition->{'@language'} = $primary_language if defined $primary_language;
            push @{$jsonld->{'bibo:edition'}}, $edition;
          }
        }
      }

      # Basisklassifikation mapping (084)
      if ($tag eq '084') {
        my ($bkl_code, $has_bkl) = (undef, 0);
        foreach my $subfield (@{_ensure_array($field->{subfield})}) {
          $has_bkl  = 1                    if $subfield->{'@code'} eq '2' && $subfield->{'#text'} eq 'bkl';
          $bkl_code = $subfield->{'#text'} if $subfield->{'@code'} eq 'a';
        }

        if ($has_bkl && $bkl_code) {
          my $bkl_subject = $self->_query_dante_api($c, $bkl_code);
          if ($bkl_subject) {
            $jsonld->{'dcterms:subject'} //= [];
            push @{$jsonld->{'dcterms:subject'}}, $bkl_subject;
          }
        }
      }

      # Subject mapping (689)
      elsif ($tag eq '689') {
        $jsonld->{'dcterms:subject'} //= [];
        my $subject = {
          '@type'          => 'skos:Concept',
          'skos:prefLabel' => []
        };

        my $foundLabel = 0;
        my $foundId    = 0;
        foreach my $subfield (@{_ensure_array($field->{subfield})}) {
          if ($subfield->{'@code'} eq 'a') {
            $foundLabel = 1;
            my $label = {'@value' => $subfield->{'#text'}};
            $label->{'@language'} = $primary_language if defined $primary_language;
            push @{$subject->{'skos:prefLabel'}}, $label;
          }
          elsif ($subfield->{'@code'} eq '0' && $subfield->{'#text'} =~ /\(DE-588\)(.+)/) {
            $foundId = 1;
            $subject->{'skos:exactMatch'} = ["http://d-nb.info/gnd/$1"];
          }
        }

        push @{$jsonld->{'dcterms:subject'}}, $subject if ($foundLabel && $foundId);
      }

      # Keywords mapping (65X)
      elsif ($tag =~ /^65\d$/) {
        $jsonld->{'dce:subject'} //= [];
        my $keyword = {
          '@type'          => 'skos:Concept',
          'skos:prefLabel' => []
        };

        foreach my $subfield (@{_ensure_array($field->{subfield})}) {
          if ($subfield->{'@code'} eq 'a') {
            my $label = {'@value' => $subfield->{'#text'}};
            $label->{'@language'} = $primary_language if defined $primary_language;
            push @{$keyword->{'skos:prefLabel'}}, $label;
          }
        }

        push @{$jsonld->{'dce:subject'}}, $keyword;
      }

      # Description/Abstract mapping (520)
      elsif ($tag eq '520') {
        $jsonld->{'bf:note'} //= [];
        foreach my $subfield (@{_ensure_array($field->{subfield})}) {
          if ($subfield->{'@code'} eq 'a') {
            my $note_text = $subfield->{'#text'};
            my $note_language;

            if ($note_text =~ s/^([a-z]{3}):\s*//i) {
              $note_language = lc($1);
            }
            else {
              $note_language = $primary_language if defined $primary_language;
            }

            my $note = {
              '@type'          => 'bf:Summary',
              'skos:prefLabel' => [{'@value' => $note_text}]
            };
            $note->{'skos:prefLabel'}[0]{'@language'} = $note_language if defined $note_language;
            push @{$jsonld->{'bf:note'}}, $note;
          }
        }
      }

      # Publication info mapping (264)
      elsif ($tag eq '264') {
        $jsonld->{'bf:provisionActivity'} //= [];
        my $provision = {'@type' => 'bf:Publication'};

        foreach my $subfield (@{_ensure_array($field->{subfield})}) {
          if ($subfield->{'@code'} eq 'a') {
            $provision->{'bf:place'} //= [];
            push @{$provision->{'bf:place'}},
              {
              '@type'          => 'schema:Place',
              'skos:prefLabel' => [
                { '@value'    => $subfield->{'#text'},
                  '@language' => $primary_language
                }
              ]
              };
          }
          elsif ($subfield->{'@code'} eq 'b') {
            $provision->{'bf:agent'} //= [];
            push @{$provision->{'bf:agent'}},
              {
              '@type'       => 'schema:Organization',
              'schema:name' => [
                { '@value'    => $subfield->{'#text'},
                  '@language' => $primary_language
                }
              ]
              };
          }
          elsif ($subfield->{'@code'} eq 'c') {
            my $date = $subfield->{'#text'};
            $date =~ s/^\[|\]$//g;
            $provision->{'bf:date'} = [$date];
          }
        }

        push @{$jsonld->{'bf:provisionActivity'}}, $provision;
      }

      # Physical description mapping (300)
      elsif ($tag eq '300') {
        foreach my $subfield (@{_ensure_array($field->{subfield})}) {
          if ($subfield->{'@code'} eq 'a') {
            $jsonld->{'rdau:P60550'} //= [];
            push @{$jsonld->{'rdau:P60550'}},
              {
              '@value'    => $subfield->{'#text'},
              '@language' => $primary_language
              };
          }
        }
      }

      # Series statement mapping (490)
      elsif ($tag eq '490') {
        $jsonld->{'rdau:P60193'} //= [];
        my $series = {
          '@type'     => 'schema:CreativeWork',
          'dce:title' => []
        };

        foreach my $subfield (@{_ensure_array($field->{subfield})}) {
          if ($subfield->{'@code'} eq 'a') {
            push @{$series->{'dce:title'}},
              {
              '@type'        => 'bf:Title',
              'bf:mainTitle' => [
                { '@value'    => $subfield->{'#text'},
                  '@language' => $primary_language
                }
              ]
              };
          }
          elsif ($subfield->{'@code'} eq 'v') {
            $series->{'bibo:volume'} = [$subfield->{'#text'}];
          }
        }

        push @{$jsonld->{'rdau:P60193'}}, $series;
      }

      # Identifier mapping (020, 024)
      if ($tag eq '020') {
        foreach my $subfield (@{_ensure_array($field->{subfield})}) {
          if ($subfield->{'@code'} eq 'a') {
            $jsonld->{'rdam:P30004'} //= [];
            push @{$jsonld->{'rdam:P30004'}},
              {
              '@type'  => 'ids:isbn',
              '@value' => $subfield->{'#text'}
              };
          }
        }
      }
      elsif ($tag eq '024') {
        my $identifier = {};
        foreach my $subfield (@{_ensure_array($field->{subfield})}) {
          if ($subfield->{'@code'} eq 'a') {
            $identifier->{'@value'} = $subfield->{'#text'};
          }
          elsif ($subfield->{'@code'} eq '2') {
            $identifier->{'@type'} = "ids:" . $subfield->{'#text'};
          }
        }
        if ($identifier->{'@value'} && $identifier->{'@type'}) {
          $jsonld->{'rdam:P30004'} //= [];
          push @{$jsonld->{'rdam:P30004'}}, $identifier;
        }
      }

      # Rights mapping (540)
      elsif ($tag eq '540') {
        foreach my $subfield (@{_ensure_array($field->{subfield})}) {
          if ($subfield->{'@code'} eq 'f') {
            $jsonld->{'edm:rights'} = [$subfield->{'#text'}];
          }
        }
      }

      # Note mapping (500, 546)
      elsif ($tag eq '500' || $tag eq '546') {
        $jsonld->{'bf:note'} //= [];
        foreach my $subfield (@{_ensure_array($field->{subfield})}) {
          if ($subfield->{'@code'} eq 'a') {
            push @{$jsonld->{'bf:note'}},
              {
              '@type'          => 'phaidra:Remark',
              'skos:prefLabel' => [
                { '@value'    => $subfield->{'#text'},
                  '@language' => $primary_language
                }
              ]
              };
          }
        }
      }

      # Role mapping (100, 700)
      elsif ($tag eq '100' || $tag eq '700') {
        my ($role, $entity) = _person_role($field);
        $jsonld->{$role} //= [];
        push @{$jsonld->{$role}}, $entity;
      }

      # Added in mapping v2026-09-14
      elsif ($tag eq '111') {
        my ($role, $entity) = _person_role($field);
        $jsonld->{$role} //= [];
        push @{$jsonld->{$role}}, $entity;
      }
      elsif ($tag eq '710') {
        my @names = map {$_->{'#text'}}
          grep {$_->{'@code'} eq 'a'} @{_ensure_array($field->{subfield})};
        @names = (undef) unless @names;

        # Added in mapping v2026-09-14
        foreach my $name (@names) {
          my ($role, $entity) = _organization_role($field, $primary_language, 'role:oth', 1, 0, $name);
          $jsonld->{$role} //= [];
          push @{$jsonld->{$role}}, $entity;
        }
      }

      # Added in mapping v2026-09-14
      elsif ($tag eq '110') {
        my ($role, $entity) = _organization_role($field, $primary_language, 'role:aut', 0, 1);
        $jsonld->{$role} //= [];
        push @{$jsonld->{$role}}, $entity;
      }
    }
  }

  $res->{jsonld} = $jsonld;
  $res->{status} = 200;

  return $res;
}

sub _get_jsonld_vetmeduni {
  my ($self, $c, $marcjson) = @_;
  my $res    = $self->_get_jsonld_univie($c, $marcjson);
  my $jsonld = $res->{jsonld};

  # CSV rule for MARC 264 $a/$b: do not import publication place or publisher.
  delete $jsonld->{'bf:provisionActivity'};

  # CSV rule for MARC 300 $a: replace the default extent mapping with schema:numberOfPages below.
  delete $jsonld->{'rdau:P60550'};

  # CSV rules for MARC 500 $a and 546 $a: do not import these fields as remarks.
  if ($jsonld->{'bf:note'}) {
    @{$jsonld->{'bf:note'}} = grep {($_->{'@type'} // '') ne 'phaidra:Remark'} @{$jsonld->{'bf:note'}};
    delete $jsonld->{'bf:note'} unless @{$jsonld->{'bf:note'}};
  }

  my (%excluded_keywords, %excluded_contributors);
  my @languages;
  foreach my $field (@{_ensure_array($marcjson->{datafield})}) {
    next unless ref $field eq 'HASH';
    my $tag = $field->{'@tag'} // '';

    # CSV rule for MARC 041 $a: import every recorded language, not only the first one.
    if ($tag eq '041') {
      foreach my $subfield (@{_ensure_array($field->{subfield})}) {
        next unless ref $subfield eq 'HASH' && ($subfield->{'@code'} // '') eq 'a';
        my $language = lc($subfield->{'#text'} // '');
        $language = 'deu' if $language eq 'ger';
        push @languages, $language if $language;
      }
    }
    # CSV rule for MARC 245 $c: do not import the statement of responsibility as role:ctb.
    elsif ($tag eq '245') {
      foreach my $subfield (@{_ensure_array($field->{subfield})}) {
        $excluded_contributors{$subfield->{'#text'}} = 1
          if ref $subfield eq 'HASH' && ($subfield->{'@code'} // '') eq 'c' && defined $subfield->{'#text'};
      }
    }
    # CSV rule for MARC 655 $a: do not import the genre/form term as dce:subject.
    elsif ($tag eq '655') {
      foreach my $subfield (@{_ensure_array($field->{subfield})}) {
        $excluded_keywords{$subfield->{'#text'}} = 1
          if ref $subfield eq 'HASH' && ($subfield->{'@code'} // '') eq 'a' && defined $subfield->{'#text'};
      }
    }
  }

  $jsonld->{'dcterms:language'} = \@languages if @languages;
  _remove_matching_entities($jsonld, 'role:ctb', 'schema:name', \%excluded_contributors);
  _remove_matching_entities($jsonld, 'dce:subject', 'skos:prefLabel', \%excluded_keywords);

  my $primary_language = _determine_language($marcjson);
  foreach my $field (@{_ensure_array($marcjson->{datafield})}) {
    next unless ref $field eq 'HASH';
    my $tag = $field->{'@tag'} // '';

    # CSV rules for MARC 502: map $b to a PHAIDRA thesis type, combine $b/$c/$d
    # into a hyphen-separated bf:Note, and use the year from $d as dcterms:date.
    if ($tag eq '502') {
      my %values;
      foreach my $subfield (@{_ensure_array($field->{subfield})}) {
        next unless ref $subfield eq 'HASH';
        push @{$values{$subfield->{'@code'}}}, $subfield->{'#text'} if defined $subfield->{'#text'};
      }

      my %thesis_types = (
        'Bachelorarbeit'      => 'Z3K6-SWVD',
        'Diplomarbeit'        => '9E94-E3F8',
        'Dissertation'        => '1PHE-7VMS',
        'Habilitationsschrift' => '9ZSV-CVJH',
        'Magisterarbeit'      => 'ST05-F6SP',
        'Masterarbeit'        => 'P2YP-BMND'
      );
      foreach my $type (@{$values{b} // []}) {
        push @{$jsonld->{'edm:hasType'}}, "https://pid.phaidra.org/vocabulary/$thesis_types{$type}"
          if $thesis_types{$type};
      }

      my @note_parts = map {@{$values{$_} // []}} qw(b c d);
      if (@note_parts) {
        my $label = {'@value' => join(' - ', @note_parts)};
        $label->{'@language'} = $primary_language if defined $primary_language;
        push @{$jsonld->{'bf:note'}}, {'@type' => 'bf:Note', 'skos:prefLabel' => [$label]};
      }
      $jsonld->{'dcterms:date'} = [@{$values{d}}] if $values{d} && @{$values{d}};
    }
    # CSV rules for MARC 971 $a: indicator 0 is a degree supervisor, 1 an assessor,
    # and 2 a co-advisor.
    elsif ($tag eq '971') {
      my %roles = ('0' => 'role:dgs', '1' => 'role:assessor', '2' => 'role:coadvisor');
      my $role = $roles{$field->{'@ind1'} // ''};
      next unless $role;
      my (undef, $entity) = _person_role($field);
      push @{$jsonld->{$role}}, $entity;
    }
    # CSV rule for MARC 300 $a: import the Alma field text as schema:numberOfPages.
    elsif ($tag eq '300') {
      foreach my $subfield (@{_ensure_array($field->{subfield})}) {
        push @{$jsonld->{'schema:numberOfPages'}}, $subfield->{'#text'}
          if ref $subfield eq 'HASH' && ($subfield->{'@code'} // '') eq 'a' && defined $subfield->{'#text'};
      }
    }
    # CSV rule for MARC 776 $o: import a DOI identifier without a doi.org URL prefix.
    elsif ($tag eq '776') {
      foreach my $subfield (@{_ensure_array($field->{subfield})}) {
        next unless ref $subfield eq 'HASH' && ($subfield->{'@code'} // '') eq 'o';
        my $doi = $subfield->{'#text'} // '';
        $doi =~ s/^\s*(?:https?:\/\/(?:dx\.)?doi\.org\/|doi:\s*)//i;
        $doi =~ s/\s+$//;
        push @{$jsonld->{'rdam:P30004'}}, {'@type' => 'ids:doi', '@value' => $doi} if $doi;
      }
    }
  }

  return $res;
}

sub _remove_matching_entities {
  my ($jsonld, $predicate, $label_predicate, $excluded) = @_;
  return unless $jsonld->{$predicate} && %{$excluded};

  @{$jsonld->{$predicate}} = grep {
    my $entity = $_;
    !grep {defined $_->{'@value'} && $excluded->{$_->{'@value'}}} @{$entity->{$label_predicate} // []};
  } @{$jsonld->{$predicate}};
  delete $jsonld->{$predicate} unless @{$jsonld->{$predicate}};
}

sub _strip_article_signs {
  my $value = shift;
  $value =~ s/<<|>>//g;
  return $value;
}

sub _person_role {
  my $field = shift;

  my $role   = 'role:oth';
  my $entity = {
    '@type'             => 'schema:Person',
    'schema:familyName' => [],
    'schema:givenName'  => []
  };

  foreach my $subfield (@{_ensure_array($field->{subfield})}) {
    if ($subfield->{'@code'} eq 'a') {
      my ($family_name, $given_name) = split /, /, $subfield->{'#text'}, 2;
      push @{$entity->{'schema:familyName'}}, {'@value' => $family_name};
      push @{$entity->{'schema:givenName'}},  {'@value' => $given_name} if defined $given_name;
    }
    elsif ($subfield->{'@code'} eq '4') {
      $role = 'role:' . $subfield->{'#text'};
    }
    elsif ($subfield->{'@code'} eq '0' && defined($subfield->{'#text'})) {
      my $value = $subfield->{'#text'};
      $value =~ s/\(DE-588\)//g;
      push @{$entity->{'skos:exactMatch'}}, {'@type' => 'ids:gnd', '@value' => $value};
    }
  }

  unless (defined($entity->{'skos:exactMatch'})) {
    foreach my $subfield (@{_ensure_array($field->{subfield})}) {
      if ($subfield->{'@code'} eq '9' && defined($subfield->{'#text'})) {
        my $value = $subfield->{'#text'};
        $value =~ s/\(orcid\)//g;
        push @{$entity->{'skos:exactMatch'}}, {'@type' => 'ids:orcid', '@value' => $value};
      }
    }
  }

  return ($role, $entity);
}

sub _organization_role {
  my ($field, $primary_language, $default_role, $include_qualifiers, $include_orcid, $name_override) = @_;

  my $role   = $default_role;
  my $name   = defined($name_override) ? $name_override : '';
  my $entity = {
    '@type'       => 'schema:Organization',
    'schema:name' => []
  };

  foreach my $subfield (@{_ensure_array($field->{subfield})}) {
    if ($subfield->{'@code'} eq 'a') {
      $name = $subfield->{'#text'} unless defined $name_override;
    }

    # Added in mapping v2026-09-14
    elsif ($include_qualifiers && $subfield->{'@code'} eq 'b') {
      $name .= ($name ? '. ' : '') . $subfield->{'#text'};
    }

    # Added in mapping v2026-09-14
    elsif ($include_qualifiers && $subfield->{'@code'} eq 'g') {
      $name .= ($name ? ' (' : '') . $subfield->{'#text'} . ($name ? ')' : '');
    }
    elsif ($subfield->{'@code'} eq '4') {
      $role = 'role:' . $subfield->{'#text'};
    }
    elsif ($subfield->{'@code'} eq '0' && defined($subfield->{'#text'})) {
      my $value = $subfield->{'#text'};
      $value =~ s/\(DE-588\)//g;
      push @{$entity->{'skos:exactMatch'}}, {'@type' => 'ids:gnd', '@value' => $value};
    }
  }

  if ($name) {
    my $name_value = {'@value' => $name};
    $name_value->{'@language'} = $primary_language if defined $primary_language;
    push @{$entity->{'schema:name'}}, $name_value;
  }

  # Added in mapping v2026-09-14
  if ($include_orcid && !defined($entity->{'skos:exactMatch'})) {
    foreach my $subfield (@{_ensure_array($field->{subfield})}) {
      if ($subfield->{'@code'} eq '9' && defined($subfield->{'#text'})) {
        my $value = $subfield->{'#text'};
        $value =~ s/\(orcid\)//g;
        push @{$entity->{'skos:exactMatch'}}, {'@type' => 'ids:orcid', '@value' => $value};
      }
    }
  }

  return ($role, $entity);
}

# Helper function to ensure subfield is always an array
sub _ensure_array {
  my $subfield = shift;
  return ref($subfield) eq 'ARRAY' ? $subfield : [$subfield];
}

# Helper function to determine language from MARC fields
sub _determine_language {
  my ($marcjson) = @_;

  # First try 041$a
  if (exists $marcjson->{datafield}) {
    foreach my $field (@{$marcjson->{datafield}}) {
      if ($field->{'@tag'} eq '041') {
        foreach my $subfield (@{_ensure_array($field->{subfield})}) {
          if ($subfield->{'@code'} eq 'a') {
            return lc($subfield->{'#text'});
          }
        }
      }
    }
  }

  # If no 041, try 008 positions 35-37
  if (exists $marcjson->{controlfield}) {
    foreach my $field (@{$marcjson->{controlfield}}) {
      if ($field->{'@tag'} eq '008') {
        my $text = $field->{'#text'};
        if (length($text) >= 38) {
          my $lang = substr($text, 35, 3);
          return lc($lang) if $lang =~ /[a-z]{3}/i;
        }
      }
    }
  }

  return undef;    # undefined if no language found
}

sub _query_dante_api {
  my ($self, $c, $bkl_code) = @_;

  # Code to query Dante API
  # TODO: put to public config
  my $api_url  = "https://api.dante.gbv.de/data";
  my $uri      = "http://uri.gbv.de/terminology/bk/$bkl_code";
  my $ua       = Mojo::UserAgent->new;
  my $response = $c->app->ua->get("$api_url?properties=notation,ancestors&uri=$uri")->result;

  if ($response->is_success) {
    my $data = $response->json;
    if ($data && ref $data eq 'ARRAY' && @$data) {
      my $selected_item = $data->[0];
      my $pref_label_de = $selected_item->{prefLabel}->{de};
      my $notation      = $selected_item->{notation}->[0];
      my $path          = $pref_label_de;
      if ($selected_item->{ancestors} && ref $selected_item->{ancestors} eq 'ARRAY') {
        foreach my $ancestor (reverse @{$selected_item->{ancestors}}) {
          my $ancestor_label = $ancestor->{prefLabel}->{de};
          $path = $ancestor_label . ' -- ' . $path if $ancestor_label;
        }
      }
      my $subject = {
        '@type'          => 'skos:Concept',
        'skos:notation'  => [$notation],
        'skos:prefLabel' => [
          { '@value'    => $pref_label_de,
            '@language' => 'deu'
          }
        ],
        'rdfs:label' => [
          { '@value'    => $path,
            '@language' => 'deu'
          }
        ],
        'skos:exactMatch' => [$uri]
      };
      return $subject;
    }
  }
  else {
    $c->app->log->error("Dante API request failed: " . $response->{message});
  }

  return undef;
}

1;
