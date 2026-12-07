function PokemonCard({ pokemon }) {

    const cores = {
        fire: "bg-orange-100 text-orange-700",
        water: "bg-blue-100 text-blue-700",
        grass: "bg-green-100 text-green-700",
        electric: "bg-yellow-100 text-yellow-700",
        poison: "bg-purple-100 text-purple-700",
        normal: "bg-gray-100 text-gray-700",
        flying: "bg-sky-100 text-sky-700",
        psychic: "bg-pink-100 text-pink-700"
    };

    const imagem =
        pokemon.sprites.other?.["official-artwork"]?.front_default
        || pokemon.sprites.front_default;

    return (
        <article className="bg-white rounded-xl shadow-lg
                            overflow-hidden">

            <div className="bg-gradient-to-br from-red-50
                            to-orange-100 p-8 text-center">

                <p className="text-gray-500 font-medium">
                    Pokémon #{pokemon.id}
                </p>

                {imagem && (
                    <img
                        src={imagem}
                        alt={pokemon.name}
                        className="w-48 h-48 object-contain mx-auto"
                    />
                )}

                <h2 className="text-4xl font-bold capitalize">
                    {pokemon.name}
                </h2>

                <div className="flex flex-wrap justify-center
                                gap-2 mt-4">

                    {pokemon.types.map(item => (

                        <span
                            key={item.type.name}
                            className={`px-4 py-1 rounded-full
                                font-medium capitalize
                                ${cores[item.type.name]
                                    || "bg-gray-100 text-gray-700"}`}
                        >
                            {item.type.name}
                        </span>

                    ))}

                </div>

            </div>

            <div className="p-6 space-y-6">

                <div className="grid grid-cols-2 gap-4">

                    <div className="bg-slate-100 rounded-lg p-4">

                        <p className="text-gray-500">Altura</p>

                        <p className="text-xl font-bold">
                            {pokemon.height / 10} m
                        </p>

                    </div>

                    <div className="bg-slate-100 rounded-lg p-4">

                        <p className="text-gray-500">Peso</p>

                        <p className="text-xl font-bold">
                            {pokemon.weight / 10} kg
                        </p>

                    </div>

                </div>

                <section>

                    <h3 className="text-xl font-bold mb-3">
                        Habilidades
                    </h3>

                    <div className="flex flex-wrap gap-2">

                        {pokemon.abilities.map(item => (

                            <span
                                key={item.ability.name}
                                className="bg-indigo-100
                                           text-indigo-700
                                           px-3 py-2 rounded-lg
                                           capitalize"
                            >
                                {item.ability.name}
                            </span>

                        ))}

                    </div>

                </section>

                <section>

                    <h3 className="text-xl font-bold mb-4">
                        Atributos
                    </h3>

                    <div className="space-y-4">

                        {pokemon.stats.map(item => (

                            <div key={item.stat.name}>

                                <div className="flex justify-between
                                                mb-2">

                                    <span className="capitalize">
                                        {item.stat.name}
                                    </span>

                                    <span className="font-bold">
                                        {item.base_stat}
                                    </span>

                                </div>

                                <div className="bg-gray-200
                                                rounded-full h-3">

                                    <div
                                        className="bg-red-500 h-3
                                                   rounded-full"
                                        style={{
                                            width: `${Math.min(
                                                item.base_stat / 255 * 100,
                                                100
                                            )}%`
                                        }}
                                    />

                                </div>

                            </div>

                        ))}

                    </div>

                </section>

            </div>

        </article>
    );
}

export default PokemonCard;