import type { SectionDef } from "@/lib/cms/schema";

/** Story cards link to "#!" today (no story pages yet), so there is no link field. Add one when story pages exist. */
export const HOME_STORIES_DEFAULTS = {
  title: "Real Results with AI GreenTick",
  stories: [
    { image: "/assets/img/story/img01.jpg", logo: "/assets/img/story/logo08.png", title: "Afriex partners with AI GreenTick to automate WhatsApp customer conversations.", cta: "Read afriex story" },
    { image: "/assets/img/story/img02.jpg", logo: "/assets/img/story/logo09.png", title: "Onboard switches to AI GreenTick for automated customer engagement.", cta: "Read onboard story" },
    { image: "/assets/img/story/img03.jpg", logo: "/assets/img/story/logo10.png", title: "Cellulant reduces manual support tasks by 60% with GreenTick.", cta: "Read cellulant story" },
    { image: "/assets/img/story/img04.jpg", logo: "/assets/img/story/logo11.png", title: "Kucoin Systems enhances customer retention with GreenTick.", cta: "Read kucoin story" },
    { image: "/assets/img/story/img05.jpg", logo: "/assets/img/story/logo12.png", title: "Growing companies scale WhatsApp sales campaigns with GreenTick", cta: "Read cellulant story" },
  ],
};
export type HomeStories = typeof HOME_STORIES_DEFAULTS;

export const homeStories: SectionDef<HomeStories> = {
  key: "home.stories",
  label: "Customer stories slider",
  page: "Home",
  defaults: HOME_STORIES_DEFAULTS,
  fields: [
    { name: "title", type: "text", label: "Title", min: 1, max: 200 },
    {
      name: "stories",
      type: "list",
      label: "Stories (keep at least 4 so the slider loops)",
      max: 12,
      fields: [
        { name: "image", type: "image", label: "Photo" },
        { name: "logo", type: "image", label: "Company logo" },
        { name: "title", type: "text", label: "Headline (also the photo description)", min: 1, max: 200 },
        { name: "cta", type: "text", label: "Link label", min: 1, max: 60 },
      ],
    },
  ],
};
