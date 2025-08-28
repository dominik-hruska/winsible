<template>
  <div class="bg-black">
    <div class="skills-container container">
      <div class="titles color-white">
        <p>{{ $t("skills.title") }}</p>
        <p>{{ $t("skills.location") }}</p>
      </div>

      <div
        v-for="(item, i) in items"
        :key="item.title"
        :class="['item-row', { active: i === activeIndex }]"
        :ref="el => (itemEls[i] = el)"
      >
        <h3>{{ item.title }}</h3>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, nextTick, computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const items = computed(() => [
  { title: t('skills.services.communications') },
  { title: t('skills.services.crossSell') },
  { title: t('skills.services.customerExperience') },
  { title: t('skills.services.litigation') },
  { title: t('skills.services.investigation') },
  { title: t('skills.services.foundations') },
  { title: t('skills.services.andMore') },
])

const activeIndex = ref(0)
const itemEls = ref([])

let ticking = false
function updateActive() {
  const centerY = window.innerHeight / 2
  let bestIdx = 0
  let bestDist = Infinity

  for (let i = 0; i < itemEls.value.length; i++) {
    const el = itemEls.value[i]
    if (!el) continue
    const r = el.getBoundingClientRect()
    const rowCenter = r.top + r.height / 2
    const dist = Math.abs(rowCenter - centerY)
    if (dist < bestDist) {
      bestDist = dist
      bestIdx = i
    }
  }
  activeIndex.value = bestIdx
  ticking = false
}

function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(updateActive)
}

onMounted(async () => {
  await nextTick()
  updateActive()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})
</script>

<style lang="scss" scoped>
.skills-container {
  padding: $space-32 0;

  @media (min-width: $media-xl) {
    padding: $space-48 0;
  }
}

.titles {
  display: flex;
  flex-direction: column;
  margin-bottom: $space-24;

  @media (min-width: $media-lg) {
    flex-direction: row;
    justify-content: space-between;
    margin-bottom: $space-32;
  }

  p {
    margin-bottom: 0;
  }
}

.item-row {
  margin-bottom: $space-16;

  &:not(:last-child) {
    border-bottom: 1px solid #b9b1ac;
  }

  @media (min-width: $media-lg) {
    margin-bottom: $space-24;
  }

  h3 {
    margin-bottom: $space-16;
    color: #b1aca6;
    text-shadow: 0 0 0 rgba(255,255,255,0);
    transition:
      color 360ms cubic-bezier(0.22, 1, 0.36, 1),
      letter-spacing 360ms cubic-bezier(0.22, 1, 0.36, 1),
      text-shadow 480ms cubic-bezier(0.22, 1, 0.36, 1);

    letter-spacing: 0;

    @media (min-width: $media-lg) {
      margin-bottom: $space-24;
    }
  }

  &.active h3 {
    color: $color-white;
    letter-spacing: 0.01em;
    text-shadow: 0 0 8px rgba(255,255,255,0.18);
  }
}
</style>
