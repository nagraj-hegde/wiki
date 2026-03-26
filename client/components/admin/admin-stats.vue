<template lang='pug'>
  v-container(fluid, fill-height)
    v-layout(row wrap)
      v-flex(xs12)
        .admin-header-icon: v-icon(size='80', color='grey lighten-2') show_chart
        .headline.primary--text Statistics
        .subtitle-1.grey--text Useful information about your wiki
        .pa-3
          .caption.pink--text.mt-3 Loading...
</template>

<script>
export default {
  components: {
    FingerprintSpinner
  },
  data() {
    return {}
  }
}
</script>

<style lang='scss'>

</style>
