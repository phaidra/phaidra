package PhaidraAPI::Model::AuthnGateway;

use strict;
use warnings;
use v5.10;
use base 'Mojo::Base';
use Mojo::URL;
use PhaidraAPI::Model::Config;

sub validate_config {
  my ($self, $gateway) = @_;
  return                                   unless defined $gateway;
  return 'Authn gateway must be an object' unless ref($gateway) eq 'HASH';

  my $clients = $gateway->{clients};
  return                                          unless defined $clients;
  return 'Authn gateway clients must be an array' unless ref($clients) eq 'ARRAY';

  my %seen;
  for my $client (@{$clients}) {
    return 'Each Authn gateway client must be an object' unless ref($client) eq 'HASH';

    my $clientid = $client->{clientid} // '';
    return 'Authn gateway client ID is invalid'
      unless $clientid =~ m{\A[A-Za-z0-9][A-Za-z0-9._-]{0,127}\z};
    return "Duplicate Authn gateway client ID: $clientid" if $seen{$clientid}++;

    my $callbackurl = $client->{callbackurl} // '';
    return "Invalid callback URL for Authn gateway client: $clientid"
      unless $self->_valid_callback_url($callbackurl);
  }

  return;
}

sub callback_url {
  my ($self, $c, $clientid) = @_;
  return unless defined($clientid) && $clientid =~ m{\A[A-Za-z0-9][A-Za-z0-9._-]{0,127}\z};

  my $config  = PhaidraAPI::Model::Config->new->get_private_config($c) || {};
  my $gateway = $config->{authngateway};
  return unless ref($gateway) eq 'HASH';
  return if $self->validate_config($gateway);

  for my $client (@{$gateway->{clients} || []}) {
    return Mojo::URL->new($client->{callbackurl}) if $client->{clientid} eq $clientid;
  }

  return;
}

sub _valid_callback_url {
  my ($self, $callbackurl) = @_;
  return unless defined($callbackurl) && !ref($callbackurl) && length($callbackurl);

  my $url    = Mojo::URL->new($callbackurl);
  my $scheme = lc($url->scheme // '');
  my $host   = lc($url->host   // '');
  return unless length($host);
  return unless $scheme eq 'https' || ($scheme eq 'http' && $host =~ m{\A(?:localhost|127(?:\.\d{1,3}){3}|::1)\z});
  return if $url->userinfo || $url->fragment || length($url->query->to_string);
  return unless $url->path->to_string =~ m{\A/(?!/)};

  return 1;
}

1;
