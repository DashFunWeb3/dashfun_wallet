import { Env, getEnv } from "../Env";

const api_local = "https://tma-server-test.nexgami.com/api/v1/"
// const api_local = "http://localhost:8088/api/v1/"
const api_test = "https://dashfun-server-test.nexgami.com/api/v1/"
const api_prod = "https://tma-server.dashfun.games/api/v1/"

const api_url = () => {
    const env = getEnv();
    switch (env) {
        case Env.Dev:
            return api_local;
        case Env.Test:
            return api_test;
        case Env.Prod:
            return api_prod;
    }
}

export default api_url;