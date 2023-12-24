<template>
  <div class="bg-grey">
    <div class="contact-container container">
      <h4>Lets start a conversation</h4>
      <p>Email: <a href="">info@winsible.com</a></p>
      <p>Phone: <a href="">+420 630 777 777</a></p>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.contact-container {
  padding: $space-64 0;

  @media (min-width: $media-xl) {
    padding: $space-120 0;
  }
}

h4 {
  font-weight: $regular-weight;
}
</style>
