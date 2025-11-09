import { callApi } from "@/utils/callApi";
import axios from "axios";

jest.mock("axios");


describe("callApi utility", () => {
    beforeEach(() => {
        jest.clearAllMocks();
        process.env.NEXT_PUBLIC_API_BASE_URL = "https://newsapi.org";
        process.env.NEXT_PUBLIC_API_VERSION = "v2";
        process.env.NEXT_PUBLIC_NEWS_API_KEY = "15c9396876fe4d9f80048ef209569206";
        process.env.NEXT_PUBLIC_DEFAULT_COUNTRY = "us";
    })

    it("makes a successfull api calls without params", async () => {
        const mockResponse = { status: "ok", articles: [{ title: "test article" }] };
        axios.get.mockResolvedValueOnce({
            data: mockResponse

        })

        const result = await callApi({
            api: "/top-headlines",
            method: "GET",
            params: {},
        })
        expect(result).toEqual(mockResponse);


        expect(axios.get).toHaveBeenCalledWith(
            expect.stringContaining("/top-headlines"),
            expect.objectContaining({
                params: expect.objectContaining({
                    country: "us",
                    apiKey: "15c9396876fe4d9f80048ef209569206",
                }),
            })
        );
    })
    // it("calls real API and checks response", async () => {
    //     jest.unmock("axios");
    //     const result = await callApi({ api: "/top-headlines", method: "GET", params: {} });
    //     console.log("Result", result);
    //     expect(result.status).toBe("ok");
    //     expect(Array.isArray(result.articles)).toBe(true);
    // });
})