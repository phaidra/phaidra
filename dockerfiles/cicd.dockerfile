# For use in phaidraorg CI/CD pipelines
FROM alpine:3.25
RUN apk add --no-cache --quiet curl helm git yq jq perl-tidy perl-critic yamllint gawk &&\
    adduser -DH user
USER user
