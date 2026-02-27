import { useDispatch } from "react-redux"
import { getRepository } from "../app/repos/repos"
import { ReposProps } from "../types/repos"
import { UserProps } from "../types/user"

const useRepository = () => {
    
    const dispatch = useDispatch()
        
    const searchRepositories = async (user: UserProps) => {
        if (!user) return

        const res = await fetch(`https://api.github.com/users/${user?.login}/repos?per_page=6`)
        const data = await res.json()

        const reposData: ReposProps[] = data?.map((item: ReposProps) => ({
            id: item.id,
            name: item.name,
            language: item.language,
            html_url: item.html_url,
            stargazers_count: item.stargazers_count,
            forks_count: item.forks_count
        }))

        dispatch(getRepository(reposData))
    }

    return { searchRepositories }
}

export default useRepository