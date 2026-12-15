export class ApiError extends Error {
    constructor (message:string) {
        super(message);
        this.name = "Error fetching Api";
    }
}

export function Errorhandle (error:unknown):void {
    if (error instanceof ApiError){
        console.log("Error: ", error.message);   
    } else if (error instanceof Error){
        console.log("Error:", error.message);
    } else{
        console.log("An unknown error happened")
    }
}