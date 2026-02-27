import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { ReposProps } from '../../types/repos'

const initialState: ReposProps[] = []

export const reposSlice = createSlice({
    name: "repos",
    initialState,
    reducers: {
        getRepository: (state, action: PayloadAction<ReposProps[]>) => {
            switch (action.type) {
                case "repos/getRepository" : 
                    return action.payload
                default :
                    return state
            }
        }
    }
})

export const { getRepository } = reposSlice.actions

export default reposSlice.reducer