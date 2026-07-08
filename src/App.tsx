function App() {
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
    <div className="w-auto h-auto">
      <h1 className="text-center">Memory Game</h1>
      <div className="flex justify-center items-center m-5">
        <div className="border grid grid-cols-3 lg:grid-cols-4 gap-2 p-2">
          {arr &&
            arr.map((url: string) => {
              return <Animation uri={url} />;
            })}
        </div>
        {/* <iframe
          className="h-36 w-36 p-1 border"
          src="https://lottie.host/embed/a21866cd-a304-4b7b-934e-22961c00877f/ybDR3biGu9.lottie"
        /> */}
      </div>
    </div>
  );
}

export default App;

interface animation {
  uri: string;
}
const Animation = ({ uri }: animation) => {
  return (
    <>
      <iframe className="h-36 w-36 p-1 border" src={uri} />
    </>
  );
};
