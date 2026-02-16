"use server"
import fs from "fs/promises"

export const submitAction = async (e) => {
    console.log(e.get("name"), e.get("address"))
    let a = await fs.writeFile("nicky.txt", `This is a test file is from ${e.get("name")} who lives at ${e.get("address")}`)
}