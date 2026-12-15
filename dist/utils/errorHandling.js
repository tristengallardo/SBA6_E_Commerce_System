export class ApiError extends Error {
    constructor(message) {
        super(message);
        this.name = "Error fetching Api";
    }
}
export function Errorhandle(error) {
    if (error instanceof ApiError) {
        console.log("Error: ", error.message);
    }
    else if (error instanceof Error) {
        console.log("Error:", error.message);
    }
    else {
        console.log("An unknown error happened");
    }
}
//# sourceMappingURL=errorHandling.js.map