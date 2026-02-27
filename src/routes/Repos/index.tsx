import { useSelector } from "react-redux"
import { RootState } from "../../app/store"
import classes from "./Repos.module.css"

const Repos = () => {

    const repository = useSelector((state: RootState) => state.repos)

    return <>
        <section className={classes.page}>
            <div className={classes.header}>
                <h1>Repositórios</h1>
                <p>Veja os projetos mais relevantes do usuário</p>
            </div>
            <div className={classes.grid}>
                {repository?.map(item => (
                    <article className={classes.card} key={item.id}>
                        <header className={classes.top}>
                            <h2>{item.name}</h2>
                            <p>{item.language}</p>
                        </header>
                        <div className={classes.stats}>
                            <span>
                                <strong>{item.stargazers_count}</strong>
                            </span>
                            <span>
                                <strong>{item.forks_count}</strong>
                            </span>
                        </div>
                        <a 
                            href={item.html_url} 
                            target="_blank"
                            className={classes.link}
                        >
                            Ir para o projeto
                        </a>
                    </article>
                ))}
            </div>
        </section>
    </>
}

export default Repos