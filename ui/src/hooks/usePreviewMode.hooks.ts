import { useAuthStore } from "../stores/auth.store"

const usePreviewMode = () => {

    const session = useAuthStore(s => s.authStatus.session)
    session ? console.log("Session found."):console.log("Session missing.")

    return !session
}

export default usePreviewMode