declare module "lottie-react" {
    import * as React from "react";

    export interface LottieProps {
        animationData: object;
        loop?: boolean;
        autoplay?: boolean;
        lottieRef?: React.Ref<any>;
        style?: React.CSSProperties;
        className?: string;
        onComplete?: () => void;
        onLoopComplete?: () => void;
        onEnterFrame?: () => void;
        onSegmentStart?: () => void;
    }

    const Lottie: React.FC<LottieProps>;
    export default Lottie;
}
