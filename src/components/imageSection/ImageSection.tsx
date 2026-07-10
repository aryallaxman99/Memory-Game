import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface ImageSectionProps {
  setScore: React.Dispatch<React.SetStateAction<number>>;
}
interface array {
  code: string;
  uri: string;
}
const ImageSection: React.FC<ImageSectionProps> = ({ setScore }) => {
  const arr: array[] = [
    {
      code: "1",
      uri: "https://lottie.host/embed/348a77a2-e2fc-4c95-b1eb-f4ed1f35a42a/WIQdAg4gpQ.lottie",
    },
    {
      code: "2",
      uri: "https://lottie.host/embed/8c70fbd8-5fdb-44cf-b2c6-19c62da50c44/sxlTV13Or4.lottie",
    },
    {
      code: "3",
      uri: "https://lottie.host/embed/502ef3a3-f6aa-4876-ba07-cacfba3d1bc7/vLOiMcAbQp.lottie",
    },
    {
      code: "4",
      uri: "https://lottie.host/embed/4fd4133c-516a-48aa-bd43-900be9dd3c48/1uiO2mQwoQ.lottie",
    },
    {
      code: "5",
      uri: "https://lottie.host/embed/717f6a43-5560-4c4e-a44b-7d2de1a3df1b/YOirdQUvZB.lottie",
    },
    {
      code: "6",
      uri: "https://lottie.host/embed/a6b0dbd7-b5ed-461f-97be-617d5cade455/958DocNzUH.lottie",
    },
    {
      code: "7",
      uri: "https://lottie.host/embed/7e8dcb90-723a-4eb7-bbc1-166563cc1bd0/qGfREr2hFP.lottie",
    },
    {
      code: "8",
      uri: "https://lottie.host/embed/b9ce392f-30da-4630-b136-5d1532a77165/TIb3yDcvDc.lottie",
    },
    {
      code: "9",
      uri: "https://lottie.host/embed/669ec933-cba9-49b7-83c1-aeee1938bb2c/rw5O9ULwXq.lottie",
    },
    {
      code: "10",
      uri: "https://lottie.host/embed/2b996a32-7ee9-4eaf-bed8-47c9f9c0b95a/RxEZhH0NSo.lottie",
    },
    {
      code: "11",
      uri: "https://lottie.host/embed/9fedb022-53c5-4e8c-978e-ac61bfc8509f/uKbSZQPIKl.lottie",
    },
    {
      code: "12",
      uri: "https://lottie.host/embed/01cf0fb9-bba0-4431-bf9a-21b64ca59d70/16Hf4sOLmU.lottie",
    },
  ];

  const [preview, setPreview] = useState<boolean>(false);
  const [flip, setFlip] = useState(true);
  const [selected, setSelected] = useState<{ id: string; from: string }[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [dataOne, setDataOne] = useState<array[]>([]);
  const [dataTwo, setDataTwo] = useState<array[]>([]);

  useEffect(() => {
    setPreview(true);
    setSelected([]);
    setMatched([]);
    setScore(0);

    let range = Math.floor(Math.random() * 4);
    const selectedCards = [...arr.slice(range, range + 8)];
    const shuffle = <T,>(arrs: T[]): T[] => {
      return [...arrs].sort(() => Math.random() - 0.5);
    };
    setDataOne(shuffle(selectedCards));
    setDataTwo(shuffle(selectedCards));

    (() => {
      setTimeout(() => {
        setPreview(false);
      }, 7000);
    })();
  }, [flip]);

  const handleFlip = (id: string, from: string) => {
    if (selected.length === 2) return;

    if (selected.find((item) => item.id === id && item.from === from)) return;

    if (selected.length === 1) {
      const first = selected[0];
      const second = { id, from };

      setSelected([first, second]);

      if (first.id === second.id && first.from !== second.from) {
        setMatched((prev) => [...prev, id]);

        setTimeout(() => {
          setScore((prev) => prev + 12.5);
          setSelected([]);
        }, 500);
      } else {
        setTimeout(() => {
          setSelected([]);
        }, 1800);
      }
    } else {
      setSelected([{ id, from }]);
    }
  };

  return (
    <div className=" flex justify-center">
      <div className="m-10">
        <div className="grid grid-cols-3 lg:grid-cols-4 gap-2 p-2">
          {dataOne &&
            dataOne.map((url: any, index: number) => {
              return (
                <div key={index}>
                  <Animation
                    id={url.code}
                    uri={url.uri}
                    from="1st"
                    matched={matched.includes(url.code)}
                    flipped={
                      preview ||
                      matched.includes(url.code) ||
                      selected.some(
                        (items) =>
                          items.id === url.code && items.from === "1st",
                      )
                    }
                    onFlip={handleFlip}
                  />
                </div>
              );
            })}
          {dataTwo &&
            dataTwo.map((url: any, index: number) => {
              return (
                <div key={index}>
                  <Animation
                    id={url.code}
                    uri={url.uri}
                    from="2nd"
                    matched={matched.includes(url.code)}
                    flipped={
                      preview ||
                      matched.includes(url.code) ||
                      selected.some(
                        (items) =>
                          items.id === url.code && items.from === "2nd",
                      )
                    }
                    onFlip={handleFlip}
                  />
                </div>
              );
            })}
        </div>
      </div>
      {matched.length == 8 && (
        <div className="felx gap-2">
          <h1>well done</h1>
          <button
            className="fixed border px-6 py-2 hover:cursor-pointer"
            onClick={() => setFlip((prev) => !prev)}
          >
            Play again
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageSection;

interface animation {
  id: string;
  uri: string;
  from: string;
  flipped: boolean;
  matched: boolean;
  onFlip: (id: string, from: string) => void;
}
const Animation = ({ id, uri, from, flipped, matched, onFlip }: animation) => {
  return (
    <div className="relative">
      <button
        className={`absolute top-1/2 left-1/2 -translate-1/2 z-20 p-4 sm:p-5 ${!matched && "hover:cursor-pointer"}`}
        onClick={() => onFlip(id, from)}
        disabled={matched}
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
          animate={{ rotateY: flipped ? 0 : 180 }}
          transition={{ duration: 2 }}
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
              className="h-24 w-24 md:h-36 md:w-36 p-1 border"
              src={uri}
            />
          </motion.div>

          <motion.div
            style={{
              position: "absolute",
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
