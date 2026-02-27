import { UserProps } from "../../types/user"
import { ErrorProps } from "../../types/error"
import { useEffect, useState } from "react"
import Search from "../../components/Search/search"
import User from "../../components/User"
import Error from "../../components/Error"
import useRepository from "../../hooks/useRepository"
import { useDispatch, useSelector } from "react-redux"
import { RootState } from "../../app/store"
import { getUser } from "../../app/user/user"

const Home = () => {

    const [error, setError] = useState<ErrorProps>()
    const [loading, setLoading] = useState<boolean>(false)

    const userGitHub = useSelector(( state: RootState ) => state.user)

    const dispatch = useDispatch()

    const { searchRepositories } = useRepository()

    const loadUser = async (userName: string) => {
        setLoading(true)

        const res = await fetch(`https://api.github.com/users/${userName}`)

        const data = await res.json()
        
        if (res.status === 403) {
            setError({
                error: true,
                message: data.message
            })
            setLoading(false)
            return

        }

        if (res.status === 404) {
            setError({
                error: true,
                message: "Usuário não encontrado"
            })
            setLoading(false)
            return
        }

        const { id, avatar_url, login, location, followers, following } = data

        const userData: UserProps = {
            id,
            avatar_url,
            followers,
            following,
            location,
            login
        }

        localStorage.setItem("user", JSON.stringify(userData))

        dispatch(getUser(userData))
        setError({
            error: false,
            message: ""
        })
        setLoading(false)
        
    }

    useEffect(() => {
        if (!userGitHub) return

        searchRepositories(userGitHub)
    }, [userGitHub])

    return <>
        <div>
            <Search loadUser={loadUser} />
            {loading && <p>Carregando dados...</p>}
            {(userGitHub?.id && !error?.error) && <User {...userGitHub} />}
            {error && <Error {...error} />}
        </div>
    </>
}

export default Home