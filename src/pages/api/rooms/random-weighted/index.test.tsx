import type { NextApiRequest, NextApiResponse } from "next";
import handler from "./index";
import { ATTRIBUTE_LIST_ENDPOINTS } from "../../constants";
import { getRandomElementFromWeightedList } from "../../utils";

jest.mock("../../constants", () => ({
    ATTRIBUTE_LIST_ENDPOINTS: {
        "location-atmospheres": { damp: 1, dry: 1 },
        "location-conditions": { clean: 1, ruined: 1 },
        "location-lighting-types": { bright: 1, dim: 1 },
        "location-room-types": { hall: 1, chamber: 1 },
        "location-scent": { floral: 1, musty: 1 },
        "location-size": { small: 1, large: 1 },
        "location-sounds": { silent: 1, noisy: 1 },
        "location-temperature": { warm: 1, cold: 1 },
        "location-unique-traits": { haunted: 1, sacred: 1 },
    },
}));

jest.mock("../../utils", () => ({
    getRandomElementFromWeightedList: jest.fn(),
}));

type JsonResponse = {
    status: jest.Mock;
    json: jest.Mock;
};

describe("rooms/random-weighted handler", () => {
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

    it("returns a random value for each room attribute", async () => {
        mockedGetRandomElementFromWeightedList
            .mockReturnValueOnce("dry")
            .mockReturnValueOnce("ruined")
            .mockReturnValueOnce("bright")
            .mockReturnValueOnce("hall")
            .mockReturnValueOnce("musty")
            .mockReturnValueOnce("large")
            .mockReturnValueOnce("silent")
            .mockReturnValueOnce("warm")
            .mockReturnValueOnce("haunted");

        const req = {} as NextApiRequest;
        const res = createRes() as unknown as NextApiResponse;

        await handler(req, res);

        expect(mockedGetRandomElementFromWeightedList).toHaveBeenCalledTimes(9);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(1, ATTRIBUTE_LIST_ENDPOINTS["location-atmospheres"]);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(2, ATTRIBUTE_LIST_ENDPOINTS["location-conditions"]);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(3, ATTRIBUTE_LIST_ENDPOINTS["location-lighting-types"]);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(4, ATTRIBUTE_LIST_ENDPOINTS["location-room-types"]);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(5, ATTRIBUTE_LIST_ENDPOINTS["location-scent"]);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(6, ATTRIBUTE_LIST_ENDPOINTS["location-size"]);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(7, ATTRIBUTE_LIST_ENDPOINTS["location-sounds"]);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(8, ATTRIBUTE_LIST_ENDPOINTS["location-temperature"]);
        expect(mockedGetRandomElementFromWeightedList).toHaveBeenNthCalledWith(9, ATTRIBUTE_LIST_ENDPOINTS["location-unique-traits"]);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({
            atmosphere: "dry",
            condition: "ruined",
            lighting: "bright",
            type: "hall",
            scent: "musty",
            size: "large",
            sounds: "silent",
            temperature: "warm",
            uniqueTrait: "haunted",
        });
    });

    it("does not add extra fields", async () => {
        mockedGetRandomElementFromWeightedList
            .mockReturnValueOnce("damp")
            .mockReturnValueOnce("clean")
            .mockReturnValueOnce("dim")
            .mockReturnValueOnce("chamber")
            .mockReturnValueOnce("floral")
            .mockReturnValueOnce("small")
            .mockReturnValueOnce("noisy")
            .mockReturnValueOnce("cold")
            .mockReturnValueOnce("sacred");

        const req = {} as NextApiRequest;
        const res = createRes() as unknown as NextApiResponse;

        await handler(req, res);

        expect(res.json).toHaveBeenCalledWith(
            expect.objectContaining({
                atmosphere: "damp",
                condition: "clean",
                lighting: "dim",
                type: "chamber",
                scent: "floral",
                size: "small",
                sounds: "noisy",
                temperature: "cold",
                uniqueTrait: "sacred",
            })
        );
        expect(res.json).toHaveBeenCalledWith(
            expect.not.objectContaining({
                value: expect.anything(),
                level: expect.anything(),
                isLocked: expect.anything(),
            })
        );
    });
});