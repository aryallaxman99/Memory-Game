import { useState } from "react";
import { motion } from "framer-motion";
const ImageSection: React.FC = () => {
  const arr: string[] = [
    "https://lottie.host/embed/348a77a2-e2fc-4c95-b1eb-f4ed1f35a42a/WIQdAg4gpQ.lottie",
    "https://lottie.host/embed/8c70fbd8-5fdb-44cf-b2c6-19c62da50c44/sxlTV13Or4.lottie",
    "https://lottie.host/embed/502ef3a3-f6aa-4876-ba07-cacfba3d1bc7/vLOiMcAbQp.lottie",
    "https://lottie.host/embed/4fd4133c-516a-48aa-bd43-900be9dd3c48/1uiO2mQwoQ.lottie",
    "https://lottie.host/embed/717f6a43-5560-4c4e-a44b-7d2de1a3df1b/YOirdQUvZB.lottie",
    "https://lottie.host/embed/a6b0dbd7-b5ed-461f-97be-617d5cade455/958DocNzUH.lottie",
    "https://lottie.host/embed/7e8dcb90-723a-4eb7-bbc1-166563cc1bd0/qGfREr2hFP.lottie",
    "https://lottie.host/embed/b9ce392f-30da-4630-b136-5d1532a77165/TIb3yDcvDc.lottie",
    "https://lottie.host/embed/669ec933-cba9-49b7-83c1-aeee1938bb2c/rw5O9ULwXq.lottie",
    "https://lottie.host/embed/2b996a32-7ee9-4eaf-bed8-47c9f9c0b95a/RxEZhH0NSo.lottie",
    "https://lottie.host/embed/9fedb022-53c5-4e8c-978e-ac61bfc8509f/uKbSZQPIKl.lottie",
    "https://lottie.host/embed/01cf0fb9-bba0-4431-bf9a-21b64ca59d70/16Hf4sOLmU.lottie",
  ];

  return (
    <div className="flex justify-center items-center m-5">
      <div className="grid grid-cols-3 lg:grid-cols-4 gap-2 p-2">
        {arr &&
          arr.map((url: string, index: number) => {
            return (
              <div key={index}>
                <Animation id={index} uri={url} />
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default ImageSection;

interface animation {
  id: number;
  uri: string;
}
const Animation = ({ id, uri }: animation) => {
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  const flip = (e: any) => {
    setIsFlipped((prev) => !prev);

    console.log(e);
  };

  return (
    <div className="relative">
      <button
        onClick={() => flip(id)}
        className="absolute top-1/2 left-1/2 -translate-1/2 z-20 p-4 sm:p-5 hover:cursor-pointer"
      >
        <svg
          className="w-6 h-6 sm:w-8 sm:h-8 md:w-9 md:h-9"
          viewBox="0 0 24 24"
          fill="none"
        >
          ...
        </svg>
      </button>
      <motion.div
        key={id.toString()}
        style={{
          width: "180px",
          height: "180px",
          perspective: "1000px",
        }}
      >
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 3 }}
          style={{
            width: "100%",
            height: "100%",
            position: "relative",
            transformStyle: "preserve-3d",
          }}
        >
          <motion.div
            style={{
              position: "absolute",
              backfaceVisibility: "hidden",
              width: "100%",
              height: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <iframe
              key={id.toString()}
              className="h-24 w-24 md:h-36 md:w-36 p-1 border"
              src={uri}
            />
          </motion.div>

          <motion.div
            style={{
              // position: "absolute",
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              width: "100%",
              height: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <iframe
              className="h-24 w-24 md:h-36 md:w-36 p-1 border"
              src="https://lottie.host/embed/a21866cd-a304-4b7b-934e-22961c00877f/ybDR3biGu9.lottie"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};
