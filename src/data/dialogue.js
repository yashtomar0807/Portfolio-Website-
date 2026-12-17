import { profile } from './profile.js';
// All guide speech lives here; greeting functions personalize the adventure.
export const dialogue = {
  outside: `First stop: ${profile.firstName}'s house. Follow the path to the front door.`,
  inside: 'Someone is still asleep… Walk up to the bed and say hello.',
  wake: name => `Zzz… Oh! Hey, ${name}! I'm ${profile.firstName}. Welcome to my little corner of the internet.`,
  menu: 'Make yourself at home. What would you like to discover?',
  explore: 'Of course! Have a look around. Talk to me or inspect anything whenever you like.',
  follow: 'Come along! I have just the spot to show you.',
  returning: 'Welcome back! What would you like to explore next?',
  about: `This photo is a little introduction. I'm a Computer Science undergraduate, and I've solved 400+ DSA problems. Here's a bit more about me.`,
  projects: 'This is where the ideas become working projects. Let me show you Grubpit and Dhappa.',
  skills: 'Every good adventure needs a toolkit. These are the languages, tools, and concepts I work with.',
  contact: 'The mailbox is always open. Here are the ways you can get in touch with me.',
  bed: 'One very comfortable bed. The adventure is already underway!',
  asleep: 'A little tour can wait. Let’s say hello to the sleepy developer by the bed first.',
  sign: `${profile.name}'s house. Visitors welcome. Developer may be napping.`,
  pikachu: 'Pika, pika! This little neighbor seems happy to see you.',
  bulbasaur: 'Bulba! A quiet moment in the tall grass.',
  door: 'Enter house',
  exit: 'Go outside',
  sleep: `Wake ${profile.firstName}`,
  talk: `Talk to ${profile.firstName}`,
  inspect: label => `Inspect ${label.toLowerCase()}`,
  titleHint: 'No random encounters. Just a few good projects.'
};
