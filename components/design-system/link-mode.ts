/** Storybook has no Next routes, so .storybook/preview.tsx switches links to its
 * own stories and the contact form to a local preview. The site uses neither. */
let storybook = false;
export const enableStorybookLinks = () => { storybook = true; };
export const inStorybook = () => storybook;
