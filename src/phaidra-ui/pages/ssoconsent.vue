<template>
  <v-container fluid class="pa-0">
    <v-row no-gutters>
      <v-col>
        <v-card tile>
          <v-card-title class="text-title-large font-weight-light text-white">{{ $t('Terms of use') }}</v-card-title>
          <v-card-text style="max-height: 500px;" class="overflow-y-auto">
            <runtimetemplate v-if="tou" :template="tou" />
          </v-card-text>
          <v-divider class="mt-5"></v-divider>
          <v-card-actions>
            <v-btn @click="back" :disabled="loading" :loading="loading" color="primary" variant="elevated">{{ $t('Back') }}</v-btn>
            <v-spacer></v-spacer>
            <v-btn @click="login" :disabled="loading" :loading="loading" color="primary" variant="elevated">{{ $t('I agree to the terms of use.') }}</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>

</template>

<script>
import { useRootStore } from '~/stores/root'
import { context } from '../mixins/context'
import { config } from '../mixins/config'
import { formatTermsForDisplay } from '../utils/formatTermsForDisplay'

export default {
  mixins: [ context, config ],
  data () {
    return {
      loading: false,
      tou: '',
      touVersion: 0
    }
  },
  methods: {
    async back () {
      window.location.href = '/'
    },
    async login () {
      const params = new URLSearchParams({ consentversion: this.touVersion })
      const client = this.$route.query.client
      if (typeof client === 'string' && client) {
        params.set('client', client)
      }
      const returnto = this.$route.query.returnto
      // harden a bit against open redirects
      if (typeof returnto === 'string' && returnto.startsWith('/') && !returnto.startsWith('//') && !/[\\\u0000-\u001f\u007f]/.test(returnto)) {
        params.set('returnto', returnto)
      }
      window.location.href = '/login?' + params.toString()
    }
  },
  created: async function () {
    const returnto = this.$route.query.returnto
    if (!this.$route.query.client && typeof returnto === 'string' && returnto.startsWith('/') && !returnto.startsWith('//') && !/[\\\u0000-\u001f\u007f]/.test(returnto)) {
      try {
        localStorage.setItem('redirect', returnto)
      } catch (_) {}
    }
    try {
      let url = "/termsofuse";
      if (this.$i18n.locale === 'deu') {
        url = url + '?lang=de'
      }
      if (this.$i18n.locale === 'ita') {
        url = url + '?lang=it'
      }
      let toures = await this.$axios.get(url);
      if (toures.data.alerts && toures.data.alerts.length > 0) {
        useRootStore().setAlerts(toures.data.alerts);
      }
      this.tou = formatTermsForDisplay(toures.data.terms);
      this.touVersion = toures.data.version;
    } catch (err) {
      console.log("err", err);
      useRootStore().setAlerts([
        {
          type: 'error',
          msg: err
        }
      ]);
    }
  },
  beforeRouteEnter: async function (to, from, next) {
    next(async function (vm) {
      vm.showtou = false
    })
  },
  beforeRouteUpdate: async function (to, from, next) {
    this.showtou = false
    next()
  }
}
</script>

