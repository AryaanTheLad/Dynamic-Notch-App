/**
 * Silent clips take turns. While two play at once, Chrome runs the whole page at the clips'
 * 30 frames a second, and scrolling stutters. So one plays at a time, and when it reaches its
 * end the next one on screen starts. A clip that is alone on screen loops.
 */
const onScreen: HTMLVideoElement[] = [];
let playing: HTMLVideoElement | undefined;

function start(clip: HTMLVideoElement | undefined) {
  playing = clip;
  void clip?.play().catch(() => {});
}

function setLoops() {
  for (const clip of onScreen) clip.loop = onScreen.length === 1;
}

function onEnded(event: Event) {
  const clip = event.currentTarget as HTMLVideoElement;
  onScreen.push(...onScreen.splice(onScreen.indexOf(clip), 1));
  start(onScreen[0]);
}

export function joinTurns(clip: HTMLVideoElement) {
  if (onScreen.includes(clip)) return;
  onScreen.push(clip);
  clip.addEventListener('ended', onEnded);
  setLoops();
  if (!playing) start(clip);
}

export function leaveTurns(clip: HTMLVideoElement) {
  const at = onScreen.indexOf(clip);
  if (at < 0) return;
  onScreen.splice(at, 1);
  clip.removeEventListener('ended', onEnded);
  clip.pause();
  setLoops();
  if (playing === clip) start(onScreen[0]);
}
