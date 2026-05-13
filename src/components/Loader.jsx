import { useState } from "react";

function Loader() {
    const [loadingStatus, setLoadingStatus] = useState(false);
    function loaderHandler() {
        setLoadingStatus(true);
        setTimeout(() => {
            setLoadingStatus(false);
        }, 2000);
    }
  return (
    <div className="w-[400px] mx-auto mt-24">
      <h1 className="text-3xl font-bold underline text-center mt-16 bg-amber-400 w-[400px] p-4 mx-auto">
        This is a simple Counter Component
      </h1>
      <button
        onClick={loaderHandler}
        className="mt-5 px-5 py-2 bg-orange-600 text-white flex gap-2 items-center "
      >
        <div>Load Data</div>
        {loadingStatus ? <div className="loader"></div> : ""}
      </button>
    </div>
  );
}

export default Loader;
