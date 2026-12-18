package PhaidraAPI::Controller::Alma;
use strict;
use warnings;
use v5.10;
use base 'Mojolicious::Controller';
use PhaidraAPI::Model::Alma;
use PhaidraAPI::Model::Config;
use PhaidraAPI::Model::Mappings::Import::Marc;

sub search {
  my ($self) = @_;

  my $res = {alerts => [], status => 200};

  my $query          = $self->req->param('query');
  my $version        = $self->req->param('version');
  my $operation      = $self->req->param('operation');
  my $recordSchema   = $self->req->param('recordSchema');
  my $maximumRecords = $self->req->param('maximumRecords');
  my $startRecord    = $self->req->param('startRecord');

  my $alma_model = PhaidraAPI::Model::Alma->new;

  # Call the alma_search method from the model
  my $r = $alma_model->alma_search($self, $query, $version, $operation, $recordSchema, $maximumRecords, $startRecord);

  if ($r->{status} != 200) {
    $self->render(json => $r, status => $r->{status});
    return;
  }

  $self->render(text => $r->{resultxml}, status => $r->{status});
}

sub get_record_json {
  my ($self) = @_;

  my $acnumber = $self->stash('acnumber');

  my $alma_model = PhaidraAPI::Model::Alma->new;
  my $r          = $alma_model->alma_get_record_json($self, $acnumber);

  $self->render(json => $r, status => $r->{status});
}

sub get_record_jsonld {
  my ($self) = @_;

  my $acnumber = $self->stash('acnumber');
  my $public_config = PhaidraAPI::Model::Config->new->get_public_config($self) // {};
  my $configured    = $public_config->{marcimportmappings};
  my @configured    = ref $configured eq 'ARRAY' ? @{$configured} : ();
  @configured = ('univie-default') unless @configured;

  my $mapping = $self->req->param('mapping');
  if (!defined $mapping) {
    $mapping = @configured == 1 || grep {$_ eq 'univie-default'} @configured
      ? (@configured == 1 ? $configured[0] : 'univie-default')
      : undef;
  }

  unless (defined $mapping && grep {defined $_ && $_ eq $mapping} @configured) {
    my $message = defined $mapping
      ? "MARC mapping is not enabled: $mapping"
      : 'MARC mapping must be selected';
    $self->render(json => {alerts => [{type => 'error', msg => $message}], status => 400}, status => 400);
    return;
  }

  my $res = {alerts => [], status => 200};

  my $alma_model = PhaidraAPI::Model::Alma->new;
  my $r          = $alma_model->alma_get_record_json($self, $acnumber);

  if ($r->{status} != 200) {
    $self->render(json => $r, status => $r->{status});
    return;
  }

  my $marcjson = $r->{json};

  my $mappings_model = PhaidraAPI::Model::Mappings::Import::Marc->new;
  my $mappingresult = $mappings_model->get_jsonld($self, $marcjson, $mapping);

  $self->render(json => $mappingresult, status => $mappingresult->{status});
}
1;
