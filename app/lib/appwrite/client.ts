import {Client, Account, Databases, Storage, TablesDB} from "appwrite"

export interface User {
    userId: string
    email: string
    password: string
    name: string
}

export const ClientConfig = {
    endpoint: import.meta.env.VITE_APPWRITE_PROJECT_ENDPOINT || "",
    projectID: import.meta.env.VITE_APPWRITE_ID || "",
    dataBaseID: import.meta.env.VITE_APPWRITE_DATABASEID || "",
    apiKey: import.meta.env.VITE_APPWRITE_SECRET || "",

}
// console.log(ClientConfig)

const client = new Client()

if (ClientConfig.endpoint) {
    client.setEndpoint(ClientConfig.endpoint)
}
if (ClientConfig.projectID) {
    client.setProject(ClientConfig.projectID)
}

const account = new Account(client)
const database = new Databases(client)
const storage = new TablesDB(client)
// console.log(account, database, storage)
export {account, database, storage}




