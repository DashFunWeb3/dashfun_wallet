import { Env, getEnv } from "../Env"

const paypalClientId: { [key in Env]: string } = {
    [Env.Dev]: "ASaIkmD-Zi2BR-tbB1qnO1BZN6wk8bH5z6yu9rhbDuX9i1RfRIZvqOYmWUuIrTmr9r5W1joSTnONhErC",
    [Env.Prod]: "AfyMOO47k40Gaasxg3sl-7u80MO7A3NZkFk7rUIt-jRS0T-9cG5Ur9A1C-KVQfUAPby93wp2bgsqvA6n",
    [Env.Test]: "ASaIkmD-Zi2BR-tbB1qnO1BZN6wk8bH5z6yu9rhbDuX9i1RfRIZvqOYmWUuIrTmr9r5W1joSTnONhErC"
}


export const PaypalApi = {

}

export const PaypalClientId = () => {
    return paypalClientId[getEnv()]
}
