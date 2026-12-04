import { instrumentSerif, jetbrainsMono, manrope } from "@/lib/fonts";
import LaplandHome from "@/components/lapland/Home";

const display = instrumentSerif;
const sans = manrope;
const mono = jetbrainsMono;

export default function Home() {
  return <LaplandHome display={display.className} sans={sans.className} mono={mono.className} />;
}
