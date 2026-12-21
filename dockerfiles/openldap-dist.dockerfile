FROM bitnamilegacy/openldap:2.6.10-debian-12-r0
ADD ../container_init/openldap/init.ldif /ldifs/init.ldif
