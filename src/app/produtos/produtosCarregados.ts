export interface IProdutoCarregados {
    id: number;
    descricao: string;
    preco: number;
    descricaoPreco: string;
    quantidadeEstoque: number;
    imagem: string;
}

export interface IProdutoCarrinho extends IProdutoCarregados {
    quantidade: number;
    
}

export const produtosCarregados: IProdutoCarregados[] = [
    { id: 1, descricao: "Mouse Gamer Redragon Cobra", preco: 439.00, descricaoPreco: "À vista no PIX", imagem: "./assets/mouse-1.png", quantidadeEstoque: 10 },
    { id: 2, descricao: "Monitor Gamer AOC Hero 24\" 144Hz", preco: 1200.50, descricaoPreco: "À vista no PIX", imagem: "./assets/monitor-1.jpg", quantidadeEstoque: 5 },
    { id: 3, descricao: "Teclado Mecânico HyperX Alloy Origins", preco: 749.99, descricaoPreco: "À vista no PIX", imagem: "./assets/teclado-1.jpg", quantidadeEstoque: 8 },
    { id: 4, descricao: "Headset Gamer Razer Kraken X", preco: 599.99, descricaoPreco: "À vista no PIX", imagem: "./assets/fone-de-ouvido-2.jpg", quantidadeEstoque: 12 },
    { id: 5, descricao: "Headset Gamer Logitech G432", preco: 299.99, descricaoPreco: "À vista no PIX", imagem: "./assets/fone-de-ouvido-1.jpg", quantidadeEstoque: 15 },
    { id: 6, descricao: "Headset Sem Fio Corsair HS70", preco: 399.99, descricaoPreco: "À vista no PIX", imagem: "./assets/fone-de-ouvido-3.jpg", quantidadeEstoque: 7 },
    { id: 8, descricao: "Placa de Vídeo NVIDIA RTX 4090 24GB", preco: 18449.99, descricaoPreco: "À vista no PIX", imagem: "./assets/placa-video.jpg", quantidadeEstoque: 10 },
    { id: 9, descricao: "Processador AMD Ryzen 5 5600X", preco: 1000.00, descricaoPreco: "À vista no PIX", imagem: "./assets/processador.jpg", quantidadeEstoque: 10 },
    { id: 10, descricao: "Notebook Lenovo IdeaPad 3", preco: 2500.00, descricaoPreco: "À vista no PIX", imagem: "./assets/laptop-1.jpg", quantidadeEstoque: 20 },
    { id: 11, descricao: "Notebook Gamer Acer Nitro 5", preco: 4500.00, descricaoPreco: "À vista no PIX", imagem: "./assets/laptop-2.jpg", quantidadeEstoque: 15 },
    { id: 12, descricao: "Mouse Óptico Multilaser Clássico", preco: 20.00, descricaoPreco: "À vista no PIX", imagem: "./assets/mouse-1.png", quantidadeEstoque: 50 },
    { id: 13, descricao: "Mouse Sem Fio Logitech M280", preco: 200.00, descricaoPreco: "À vista no PIX", imagem: "./assets/mouse-2.jpg", quantidadeEstoque: 25 },
    { id: 14, descricao: "Mouse Retrátil Trust Micro", preco: 50.00, descricaoPreco: "À vista no PIX", imagem: "./assets/mouse-4.jpg", quantidadeEstoque: 30 },
    { id: 15, descricao: "Teclado Membrana Dell KB216", preco: 159.99, descricaoPreco: "À vista no PIX", imagem: "./assets/teclado-2.jpg", quantidadeEstoque: 10 }
];