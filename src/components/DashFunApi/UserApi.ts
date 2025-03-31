import axios from "axios";
import api_url from "./apiEnv";

const dashFunApiUrl = api_url();

const UserApi = {
    apiUrl: (): string => {
        return dashFunApiUrl + "user/"
    },

    userAvatar: async (userId: string, photoFile: string): Promise<string> => {
        const api = UserApi.apiUrl() + `${userId}/avatar`
        const result = await axios.get(api, {
            params: {
                photo_path: photoFile
            },
            responseType: "blob"
        })
        if (result.status == 200) {
            return URL.createObjectURL(result.data);
        } else {
            //用户没有头像
            return "";
        }
    }
}

export {UserApi}  ;