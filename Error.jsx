function Error({ mensagem, tentarNovamente }) {

    return (
        <section
            role="alert"
            className="bg-red-50 border border-red-300
                       rounded-xl p-8 text-center"
        >

            <span className="text-5xl">⚠️</span>

            <h2 className="text-2xl font-bold
                           text-red-700 mt-4">
                Erro na requisição
            </h2>

            <p className="text-red-600 my-4">
                {mensagem}
            </p>

            <button
                onClick={tentarNovamente}
                className="bg-red-600 hover:bg-red-700
                           text-white px-6 py-3 rounded-lg"
            >
                Tentar novamente
            </button>

        </section>
    );
}

export default Error;