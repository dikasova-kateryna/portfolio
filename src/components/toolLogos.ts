import chatgpt from '../assets/logos/chatgpt.webp'
import claude from '../assets/logos/claude.webp'
import fal from '../assets/logos/fal-ai.webp'
import figjam from '../assets/logos/figjam.webp'
import figmaMake from '../assets/logos/figma-make.webp'
import figma from '../assets/logos/figma.webp'
import gemini from '../assets/logos/gemini.webp'
import illustrator from '../assets/logos/illustrator.webp'
import jira from '../assets/logos/jira.webp'
import lightroom from '../assets/logos/lightroom.webp'
import midjourney from '../assets/logos/midjourney.webp'
import miro from '../assets/logos/miro.webp'
import photoshop from '../assets/logos/photoshop.webp'

/** The logos from the section "logos" in Figma, by the name of the tool on the tag. */
export const toolLogos: Record<string, string | undefined> = {
  Figma: figma,
  'Figma Make': figmaMake,
  Photoshop: photoshop,
  'Adobe Photoshop': photoshop,
  'Adobe Illustrator': illustrator,
  Lightroom: lightroom,
  FigJam: figjam,
  Miro: miro,
  Jira: jira,
  Midjourney: midjourney,
  Claude: claude,
  ChatGPT: chatgpt,
  Gemini: gemini,
  'Fal.ai': fal,
}
