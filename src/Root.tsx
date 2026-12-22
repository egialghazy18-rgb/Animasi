import {Composition} from 'remotion';
import {Video, TOTAL} from './engine/render/Video';
export const Root = () => (<Composition id="Video" component={Video} durationInFrames={TOTAL * 2} fps={60} width={1080} height={1920} />);
