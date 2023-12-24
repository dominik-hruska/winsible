import StoryblokClient from "storyblok-js-client";

const accessToken = import.meta.env.VITE_STORYBLOK_TOKEN;

const Storyblok = new StoryblokClient({
  accessToken: accessToken,
  // other options like cache can be added here
});

export default Storyblok;
