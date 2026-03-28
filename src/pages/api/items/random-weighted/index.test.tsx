import type { NextApiRequest, NextApiResponse } from "next";
import handler from "./index";
import { ATTRIBUTE_LIST_ENDPOINTS } from "../../constants";
import { getRandomElementFromWeightedList } from "../../utils";

jest.mock("../../constants", () => ({
    ATTRIBUTE_LIST_ENDPOINTS: {
        "item-type": { weapon: 1, armor: 1 },
        "item-condition": { new: 1, worn: 1 },
    },
}));

jest.mock("../../utils", () => ({
    getRandomElementFromWeightedList: jest.fn(),
}));

type JsonResponse = {
    status: jest.Mock;
    json: jest.Mock;
};

describe("items/random-weighted handler", () => {
    const mockedGetRandomElementFromWeightedList = getRandomElementFromWeightedList as jest.MockedFunction<
        typeof getRandomElementFromWeightedList
    >;

    afterEach(() => {
        jest.restoreAllMocks();
        mockedGetRandomElementFromWeightedList.mockReset();
    });

    const createRes = (): JsonResponse => {
        const json = jest.fn();
        const status = jest.fn().mockReturnValue({ json });

        return { status, json };
    };

    it("returns a random value for each item attribute plus value", async () => {
        mockedGetRandomElementFromWeightedList
            .mockReturnValueOnce("weapon")
            .mockReturnValueOnce("new");

        jest.spyOn(Math, "random").mockReturnValue(0.42);

        const req = {} as NextApiRequest;
        const res = createRes() as unknown as NextApiResponse;

        await handler(req, res);

        expect(mockedGetRandomElementFromWeightedList).toHaveBeenCalledTimes(2);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(1, ATTRIBUTE_LIST_ENDPOINTS["item-type"]);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(2, ATTRIBUTE_LIST_ENDPOINTS["item-condition"]);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({
            type: "weapon",
            condition: "new",
            value: 42,
        });
    });

    it("sets value to a whole number from 0 to 99", async () => {
        mockedGetRandomElementFromWeightedList
            .mockReturnValueOnce("armor")
            .mockReturnValueOnce("worn");

        jest.spyOn(Math, "random").mockReturnValue(0.01);

        const req = {} as NextApiRequest;
        const res = createRes() as unknown as NextApiResponse;

        await handler(req, res);

        expect(res.json).toHaveBeenCalledWith(
            expect.objectContaining({
                value: 1,
            })
        );
    });
});