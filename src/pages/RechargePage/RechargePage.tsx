import React, { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { PaypalClientId, RechargeApi, RechargeOrderDetail, UserApi } from "../../components/DashFunApi";
import { L, LangKeys } from "../../components/language/Language";
import { formatNumber, toCurrency } from "../../components/Utils";
import Avatar from "react-avatar";
import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";

const RechargePage: React.FC = () => {
    const ps = useParams();
    const [orderId, _setOrderId] = useState(ps.orderId);
    const [userAvatar, setUserAvatar] = useState<string>("");
    const [loading, setLoading] = useState(false);
    const [orderDetail, setOrderDetail] = useState<RechargeOrderDetail | null>(null);
    const nav = useNavigate();

    const getOrder = async (orderId: string) => {
        setLoading(true);
        try {
            const result = await RechargeApi.getOrderDetail(orderId)
            setOrderDetail(result);
        } catch (e) {
            console.log(e)
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (orderId && orderId != "") {
            getOrder(orderId)
        }
    }, [orderId])

    useEffect(() => {
        if (orderDetail && orderDetail.photo != "") {
            UserApi.userAvatar(orderDetail.user_id, orderDetail.photo).then((url) => {
                setUserAvatar(url);
            })
        }
    }, [orderDetail])

    const price = toCurrency((orderDetail?.order.price || 0) / 100)

    return (
        <div className="w-full flex flex-col gap-2 items-center justify-center">
            <img src="https://res.dashfun.games/icons/dashfun-icon-256.png" className="w-24" />
            <p className="text-3xl font-semibold pb-2">DashFun Order</p>
            {
                loading ? <span className="loading loading-dots loading-xl"></span> :
                    <div className="w-full items-center justify-center p-4 card bg-base-300 shadow-md">
                        <div className="flex flex-row items-center justify-center gap-2 w-full">
                            <img src="https://res.dashfun.games/icons/dashfun-diamond.png" className="w-13"></img>
                            <div className="flex flex-col">
                                <p className="text-lg font-semibold max-w-[300px]">{orderDetail?.order.diamond} <L langKey={LangKeys.Common_DashFunDiamond} /></p>
                                <p className="text-md base-content">${price}</p>
                            </div>
                        </div>
                        <div className="divider"></div>
                        <div className="w-full flex flex-col items-center justify-center">
                            <p className=" font-semibold">To DashFun Account</p>
                            <div className="w-full flex flex-row items-center justify-center gap-2 pt-1">
                                <Avatar size="48" textSizeRatio={2} round={true}
                                    src={userAvatar}
                                    name={orderDetail?.display_name} />
                                <div className="flex flex-col">
                                    <p className="text-xl font-semibold"> {orderDetail?.display_name}</p>
                                    <div className="flex flex-row items-center">
                                        <p className="text-md base-content pr-1"><L langKey={LangKeys.Common_Balance} />:</p>
                                        <img src="https://res.dashfun.games/icons/dashfun-diamond.png" className="w-5"></img>
                                        <p className="pl-1 text-md font-semibold base-content">{formatNumber(orderDetail?.balance)}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="divider"></div>
                        {/* <StripeRecharge orderId={orderId || ""} /> */}
                        <PaypaylRecharge orderId={orderId || ""} />
                    </div>}
        </div>
    )
}

const PaypaylRecharge: React.FC<{ orderId: string }> = ({ orderId }) => {
    return <PayPalScriptProvider options={{
        clientId: PaypalClientId(),
        buyerCountry: "US",
        currency: "USD",
        components: "buttons",
        disableFunding: "paylater",

    }}>
        <PayPalButtons
            style={{
                shape: "rect",
                layout: "vertical",
                color: "blue",
                label: "pay",
            }}

            createOrder={async (data) => {
                try {
                    console.log("create order", data);
                    const order = await RechargeApi.paypalCreateOrder(orderId);
                    return order.payment_id;
                } catch (e) {
                    throw new Error(e as string)
                }
            }}

            onApprove={async (data) => {
                try {
                    console.log("on approve", data);
                    const order = await RechargeApi.paypalCaptureOrder(orderId);
                    // if (order.status == 1) {
                    //     window.location.href = "/recharge/result/success";
                    // } else {
                    //     window.location.href = "/recharge/result/failed";
                    // }
                } catch (e) {
                    // window.location.href = "/recharge/result/failed";
                    throw new Error(e as string)
                }
            }}
        />
    </PayPalScriptProvider>
}

const StripeRecharge: React.FC<{ orderId: string }> = ({ orderId }) => {
    return <form action={RechargeApi.stripeCheckoutUrl()} method="post">
        <input type="hidden" name="order_id" value={orderId} />
        <button className="btn btn-primary" type="submit">Checkout</button>
    </form>
}

export default RechargePage