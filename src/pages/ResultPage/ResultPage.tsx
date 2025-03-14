import { Player } from "@lottiefiles/react-lottie-player";
import { FC, useState } from "react";
import { useParams } from "react-router-dom";

import success from "@/assets/animations/successful.json";
import failed from "@/assets/animations/failed.json";

const RechargeResultPage: React.FC = () => {
    const ps = useParams();
    const [result] = useState(ps.result);
    return <div className="w-full flex flex-col gap-2 items-center justify-center">
        <img src="https://res.dashfun.games/icons/dashfun-icon-256.png" className="w-24" />
        <p className="text-3xl font-semibold pb-2">DashFun Order</p>
        {
            result === "success" ? <Success /> : <Failed />
        }
        <button className="btn btn-primary mt-3" onClick={() => {
            window.close();
        }}>Close</button>
    </div>
}

const Success: FC = () => {
    return <div className="flex flex-col w-full items-center pt-4">
        <p className="text-2xl font-semibold">🎉 Congratulations! 🎉</p>
        <Player
            src={success}
            loop={false}
            autoplay
            keepLastFrame
            style={{ width: "300px" }}
        />
        <p className="text-lg font-semibold">Payment Successful!</p>
        <p className="text-xl font-semibold">Head back to DashFun to view your balance!</p>
    </div>
}

const Failed: FC = () => {
    return <div className="flex flex-col w-full items-center pt-4">
        <p className="text-2xl font-semibold">😢 Payment Failed 😢</p>
        <Player
            src={failed}
            loop={false}
            autoplay
            keepLastFrame
            style={{ width: "300px" }}
        />
        <p className="text-lg font-semibold">Please check your payment details and try again!</p>
    </div>
}


export default RechargeResultPage;