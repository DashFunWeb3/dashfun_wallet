import axios from "axios"
import api_url from "./apiEnv"

const dashFunApiUrl = api_url();

export type RechargeOrder = {
    id: string,
    user_id: string,
    payment_id: string,
    from: number,
    price: number,
    diamond: number,
    payload: string,
    message: string,
    create_at: number,
    pay_at: number,
    status: number
}

export type RechargeOrderDetail = {
    user_id: string,
    photo: string,
    display_name: string,
    balance: number,
    order: RechargeOrder,
}

const RechargeApi = {
    apiUrl: (path?: string): string => {
        let p = dashFunApiUrl + "recharge/"
        if (path) {
            p = p + path;
        }
        return p;
    },

    stripeCheckoutUrl: (): string => {
        return RechargeApi.apiUrl("stripe/checkout")
    },

    paypalCreateOrder: async (orderId: string): Promise<RechargeOrder> => {
        const api = RechargeApi.apiUrl() + "paypal/create_order"

        const formdata = new FormData()
        formdata.append("order_id", orderId)
        const result = await axios.post(api, formdata)
        if (result.status == 200) {
            if (result.data.code == 0) {
                return result.data.data as RechargeOrder;
            } else {
                throw result.data.msg
            }
        }
        else {
            throw result.status
        }
    },

    paypalCaptureOrder: async (orderId: string): Promise<RechargeOrder> => {
        const api = RechargeApi.apiUrl() + "paypal/capture_order"

        const formdata = new FormData()
        formdata.append("order_id", orderId)
        const result = await axios.post(api, formdata)
        if (result.status == 200) {
            if (result.data.code == 0) {
                return result.data.data as RechargeOrder;
            } else {
                throw result.data.msg
            }
        }
        else {
            throw result.status
        }
    },


    getOrder: async (orderId: string): Promise<RechargeOrder> => {
        const api = RechargeApi.apiUrl() + "order/" + orderId
        const result = await axios.get(api)
        if (result.status == 200) {
            if (result.data.code == 0) {
                return result.data.data as RechargeOrder;
            } else {
                throw result.data.msg
            }
        }
        else {
            throw result.status
        }
    },

    getOrderDetail: async (orderId: string): Promise<RechargeOrderDetail> => {
        const api = RechargeApi.apiUrl() + "detail/" + orderId
        const result = await axios.get(api)
        if (result.status == 200) {
            if (result.data.code == 0) {
                return result.data.data as RechargeOrderDetail;
            } else {
                throw result.data.msg
            }
        }
        else {
            throw result.status
        }
    },

}


export default RechargeApi;