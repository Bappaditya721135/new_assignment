import axios from 'axios';


export const callApi = async ({ api, method, params={} }) => {

    const apiUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}/${process.env.NEXT_PUBLIC_API_VERSION}${api}`;
    try {
        let res;
        switch (method.toUpperCase()) {
            case "GET":
                res = await axios.get(`${apiUrl}`, {
                    params: {
                        country: process.env.NEXT_PUBLIC_DEFAULT_COUNTRY || 'us',
                        apiKey: process.env.NEXT_PUBLIC_NEWS_API_KEY,
                        ...params
                    }
                })
                break;
            default:
                throw new Error(`Unsupported method: ${method}`);
        }
        // NOTE * if you are seeing this it's a utilty function for all the method get, post, put, delete now i am only using get so i havent written the other methods.
        return res.data;
    } catch (error) {
        return error;
    }
};