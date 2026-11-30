<script setup lang="ts">
import { computed, unref } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import SlideLink from '@slidev/client/builtin/Link.vue'

const props = withDefaults(defineProps<{ to: number | string; step?: number }>(), { step: 0 })
const { $nav } = useSlideContext()
const { isPrintMode } = useNav()
const page = computed(() => unref($nav.value.slides).find(slide => {
  const meta = slide.meta.slide?.frontmatter
  return typeof props.to === 'number' ? meta?.result === props.to : meta?.routeAlias === props.to
})?.no)
const destination = computed(() => {
  if (isPrintMode.value || !props.step) return page.value
  return `${page.value}?clicks=${props.step}`
})
</script>

<template>
  <SlideLink v-if="page && destination" :to="destination" class="algorithm-link"
    :data-alg-page="page" :data-alg-step="step" @click.stop><slot /></SlideLink>
</template>

<style scoped>
.algorithm-link {
  color:#345d81;
  font-weight:550;
  text-decoration:underline;
  text-decoration-color:#99aebf;
  text-underline-offset:3px;
  border:0;
}
.algorithm-link:hover,.algorithm-link:focus-visible { color:#193d67; text-decoration-color:currentColor; }
.algorithm-link.proof-step {
  position:absolute;
  left:3.5rem;
  top:0.75rem;
  font-size:16px;
  line-height:1.35;
  white-space:nowrap;
}
</style>
