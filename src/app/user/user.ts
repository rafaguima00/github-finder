import { createSlice } from "@reduxjs/toolkit"
import { UserProps } from "../../types/user"

const initialState: UserProps = {
    id: null,
    avatar_url: "",
    login: "",
    location: "",
    followers: 0,
    following: 0
}

export const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        getUser: (state, action) => {
            switch (action.type) {
                case "user/getUser" :

                    if (!action.payload.id) {
                        return null
                    }

                    return action.payload
                default :
                    return state
            }
        }
    }
})

export const { getUser } = userSlice.actions

export default userSlice.reducer