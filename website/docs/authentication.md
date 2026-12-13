# Authentication

## Overview

PHAIDRA can be coupled with various mechanisms for authentication and the retrieval of user attributes and other information. Built in are:

* admin accounts - for Fedora, PHAIDRA and other services.

* LDAP + LAM (LDAP Account Manager - for defining local PHAIDRA accounts.

* Shibboleth - with affiliation filter to limit login to configured affiliations.

* Lightweight SCIM - a `/Users/<username>` call authenticated by JWT

Often the authentication is tailored for a particular institution, e.g. using institution's LDAP, or it's user database (via a small SCIM adapter), etc.

## Authn gateway clients

Applications that use PHAIDRA authentication (institutional repository, media library) must be registered in the private
configuration under `authngateway.clients`. Each entry contains a unique client ID
and an exact callback URL:

```json
{
  "authngateway": {
    "clients": [
      {
        "clientid": "ir",
        "callbackurl": "https://uscholar.phaidra.org/auth/shibboleth"
      },
      {
        "clientid": "mediathekzeitgeschichte",
        "callbackurl": "https://mediathek-zeitgeschichte.example.org/auth/shibboleth"
      }
    ]
  }
}
```

The application starts authentication at `/login?client=<clientid>&returnto=/path`.
PHAIDRA rejects unregistered clients and constructs the redirect from the registered
callback URL; callback URLs supplied by a request are never accepted. Production
callbacks must use HTTPS. HTTP is accepted only for loopback development addresses.
The optional `returnto` value is restricted to a local path and is passed to the
registered callback as a query parameter.

Applications and PHAIDRA must use a cookie and CORS configuration that permits the
callback application to make credentialed API requests.

## Attributes

User attributes are useful to display basic information about owner accounts (name, email) as well as for authorization (affiliation, groups). Information about organisational structure is also helpful, i.e. for restricting object access to particular org units (if coupled with retrieving user's affiliation upon login) or for association of objects to units. The organigramm is implemented as a static JSON in configuration.