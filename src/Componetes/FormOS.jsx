import { useState, useEffect } from "react";
import "./FormOS.css";

function FormOS() {
    const [otica, setOtica] = useState("");
    const [cliente, setCliente] = useState("");
    const [cnpj, setCnpj] = useState("");
    const [tipoLente, setTipoLente] = useState("");
    const [material, setMaterial] = useState("");
    const [tratamentos, setTratamentos] = useState([]);
    const [busca, setBusca] = useState("");

    const [mostrarReceita, setMostrarReceita] = useState(false);

    const [odEsferico, setOdEsferico] = useState("");
    const [oeEsferico, setOeEsferico] = useState("");
    const [dp, setDp] = useState("");

    const [ordens, setOrdens] = useState(() => {
        const dadosSalvos = localStorage.getItem("ordens");

        return dadosSalvos
            ? JSON.parse(dadosSalvos)
            : [];
    });



    useEffect(() => {
        console.log("Salvando:", ordens);

        localStorage.setItem(
            "ordens",
            JSON.stringify(ordens)
        );
    }, [ordens]);

    const [status, setStatus] = useState("Estoque");


    const numeroOS = `${new Date().getFullYear()}-${String(
        ordens.length + 1
    ).padStart(4, "0")}`;

    const [odCilindrico, setOdCilindrico] = useState("");
    const [odEixo, setOdEixo] = useState("");

    const [oeCilindrico, setOeCilindrico] = useState("");
    const [oeEixo, setOeEixo] = useState("");

    const [add, setAdd] = useState("");
    const [altura, setAltura] = useState("");

    const [armacao, setArmacao] = useState("");
    const [cor, setCor] = useState("");
    const [observacao, setObservacao] = useState("");


    function alterarTipoLente(tipo) {

        if (tiposLente.includes(tipo)) {

            setTiposLente(
                tiposLente.filter(item => item !== tipo)
            );

        } else {

            setTiposLente([
                ...tiposLente,
                tipo
            ]);

        }

    }

    function alterarTratamento(tratamento) {

        if (tratamentos.includes(tratamento)) {

            setTratamentos(
                tratamentos.filter(item => item !== tratamento)
            );

        } else {

            setTratamentos([
                ...tratamentos,
                tratamento
            ]);

        }

    }


    function cadastrarOS(event) {
        event.preventDefault();

        if (!otica || !cliente || !cnpj) {
            alert("Preencha Ótica, Cliente e CNPJ.");
            return;
        }

        if (!tipoLente) {
            alert("Selecione pelo menos um tipo de lente.");
            return;
        }

        const dataCadastro = new Date().toLocaleDateString("pt-BR");

        const novaOS = {
            os: numeroOS,
            otica,
            cliente,
            cnpj,

            tipoLente,
            material,
            tratamentos,

            receita: {
                odEsferico,
                odCilindrico,
                odEixo,

                oeEsferico,
                oeCilindrico,
                oeEixo,

                add,
                dp,
                altura
            },

            armacao,
            cor,
            observacao,

            status,
            data: dataCadastro
        };

        setOrdens([...ordens, novaOS]);

        setOtica("");
        setCliente("");
        setCnpj("");
        setTipoLente("");
        setMaterial("");
        setTratamentos([]);

        setOdEsferico("");
        setOdCilindrico("");
        setOdEixo("");

        setOeEsferico("");
        setOeCilindrico("");
        setOeEixo("");

        setAdd("");
        setDp("");
        setAltura("");

        setArmacao("");
        setCor("");
        setObservacao("");

        setStatus("Estoque");
        setMostrarReceita(false);
    }

    const totalOS = ordens.length;

    const totalEstoque = ordens.filter(
        (ordem) => ordem.status === "Estoque"
    ).length;

    const totalSurfacagem = ordens.filter(
        (ordem) => ordem.status === "Surfaçagem"
    ).length;

    const totalMontagem = ordens.filter(
        (ordem) => ordem.status === "Montagem"
    ).length;

    const totalFinalizado = ordens.filter(
        (ordem) => ordem.status === "Finalizado"
    ).length;


    const ordensFiltradas = ordens.filter((ordem) =>
        ordem.os.toLowerCase().includes(busca.toLowerCase()) ||
        ordem.otica.toLowerCase().includes(busca.toLowerCase()) ||
        ordem.cliente.toLowerCase().includes(busca.toLowerCase())
    );

    return (
        <section className="container">

            <div className="card">
                <h2 className="titulo">
                    Sistema de Gestão de Pedidos e Produção Óptica
                </h2>
                <input
                    className="campo-busca"
                    type="text"
                    placeholder="Buscar por OS, Ótica ou Cliente..."
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                />

                <form className="form-os" onSubmit={cadastrarOS}>

                    <div className="card-formulario">

                        <input
                            type="text"
                            placeholder="Nome da Ótica"
                            value={otica}
                            onChange={(e) => setOtica(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Nome do Cliente"
                            value={cliente}
                            onChange={(e) => setCliente(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="CNPJ da Ótica"
                            value={cnpj}
                            onChange={(e) => setCnpj(e.target.value)}
                        />

                    </div>

                    <div className="receita-grid">
                        <h3>Dados da Receita</h3>

                        <input
                            type="text"
                            placeholder="OD Esférico"
                            value={odEsferico}
                            onChange={(e) => setOdEsferico(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="OD Cilíndrico"
                            value={odCilindrico}
                            onChange={(e) => setOdCilindrico(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="OD Eixo"
                            value={odEixo}
                            onChange={(e) => setOdEixo(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="OE Esférico"
                            value={oeEsferico}
                            onChange={(e) => setOeEsferico(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="OE Cilíndrico"
                            value={oeCilindrico}
                            onChange={(e) => setOeCilindrico(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="OE Eixo"
                            value={oeEixo}
                            onChange={(e) => setOeEixo(e.target.value)}
                        />

                    </div>


                    <div className="secao-lentes">

                        <div className="bloco-lente">
                            <h3>Tipo da Lente</h3>

                            <select
                                value={tipoLente}
                                onChange={(e) => setTipoLente(e.target.value)}
                            >
                                <option value="">Selecione</option>
                                <option value="Visão Simples">Visão Simples</option>
                                <option value="Bifocal">Bifocal</option>
                                <option value="Multifocal">Multifocal</option>
                            </select>
                        </div>

                        <div className="bloco-lente">
                            <h3>Material</h3>

                            <select
                                value={material}
                                onChange={(e) => setMaterial(e.target.value)}
                            >
                                <option value="">Selecione</option>
                                <option value="CR-39">CR-39</option>
                                <option value="Policarbonato">Policarbonato</option>
                                <option value="Índice 1.67">Índice 1.67</option>
                                <option value="Índice 1.74">Índice 1.74</option>
                            </select>
                        </div>

                        <div className="bloco-tratamentos">
                            <h3>Tratamentos</h3>

                            <div className="tratamentos-grid">

                                <label>
                                    <input
                                        type="checkbox"
                                        onChange={() => alterarTratamento("Blue Light")}
                                    />
                                    Blue Light
                                </label>

                                <label>
                                    <input
                                        type="checkbox"
                                        onChange={() => alterarTratamento("Transitions")}
                                    />
                                    Transitions
                                </label>

                                <label>
                                    <input
                                        type="checkbox"
                                        onChange={() => alterarTratamento("Foto Cromática")}
                                    />
                                    Foto Cromática
                                </label>

                                <label>
                                    <input
                                        type="checkbox"
                                        onChange={() => alterarTratamento("Antirreflexo")}
                                    />
                                    Antirreflexo
                                </label>

                            </div>

                        </div>

                    </div>

                    <button type="submit">
                        Confirmar
                    </button>

                </form>
            </div>

            <div className="card">
                <h3 className="subtitulo">
                    Pedidos em Produção ({ordens.length})
                </h3>



                <table className="tabela-os">
                    <thead>
                        <tr>
                            <th>OS</th>
                            <th>Ótica</th>
                            <th>Cliente</th>
                            <th>Status</th>
                            <th>Data</th>
                        </tr>
                    </thead>

                    <tbody>
                        {ordensFiltradas.map((ordem) => (
                            <tr key={ordem.os}>
                                <td>{ordem.os}</td>
                                <td>{ordem.otica}</td>
                                <td>{ordem.cliente}</td>
                                
                                <td>
                                    <span
                                        className={`status ${ordem.status
                                            .toLowerCase()
                                            .replaceAll(" ", "-")
                                            .normalize("NFD")
                                            .replace(/[\u0300-\u036f]/g, "")}`}
                                    >
                                        {ordem.status}
                                    </span>
                                </td>
                                <td>{ordem.data}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="dashboard-cards">

                <div className="card-indicador">
                    <h4>Total OS</h4>
                    <span>{totalOS}</span>
                </div>

                <div className="card-indicador">
                    <h4>Estoque</h4>
                    <span>{totalEstoque}</span>
                </div>

                <div className="card-indicador">
                    <h4>Surfaçagem</h4>
                    <span>{totalSurfacagem}</span>
                </div>

                <div className="card-indicador">
                    <h4>Montagem</h4>
                    <span>{totalMontagem}</span>
                </div>

                <div className="card-indicador">
                    <h4>Finalizado</h4>
                    <span>{totalFinalizado}</span>
                </div>

            </div>

        </section>
    );
}

export default FormOS;