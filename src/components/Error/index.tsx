import { ErrorProps } from "../../types/error"

const Error = ({ message }: ErrorProps) => {
    return <>
        <div>
            <p>{message}</p>
        </div>
    </>
}

export default Error