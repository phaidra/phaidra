FROM prom/prometheus:v3.17.0
ADD ../container_init/prometheus/prometheus.yaml /etc/prometheus/prometheus.yml
ADD ../container_init/prometheus/prometheus-entrypoint.sh /prometheus-entrypoint.sh
ENTRYPOINT ["/prometheus-entrypoint.sh"]
