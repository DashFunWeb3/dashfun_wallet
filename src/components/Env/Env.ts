enum Env {
    Dev,
    Test,
    Prod
}

let env: Env = Env.Test

const getEnv = () => {
    return env
}

const checkEnv = () => {
    const url = window.location.href;
    if (url.indexOf("https://order-test") >= 0) {
        env = Env.Test
    } else if (url.indexOf("https://order.dashfun.games") >= 0) {
        env = Env.Prod
    } else {
        env = Env.Dev
    }
}

checkEnv();

export { getEnv, Env }