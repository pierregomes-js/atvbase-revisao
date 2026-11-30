//Questoes conceituais ao final


class Jogador {

    private _id: number;
    private _nome: string;
    private _vida: number;
    private _forcaAtaque: number;

    constructor(id: number, nome: string, vida: number, forcaAtaque: number) {

        if (vida > 100) {
            vida = 100;
        } else if (vida < 0) {
            vida = 0;
        }

        if (forcaAtaque < 0) {
            forcaAtaque = 0;
        }


        this._id = id;
        this._nome = nome;
        this._vida = (vida >= 0 && vida <= 100) ? vida : 100
        this._forcaAtaque = forcaAtaque;
    }

    public get nome(): string {
        return this._nome;
    }


    public set nome(n: string) {
        this._nome = n;
    }


    public get id(): number {
        return this._id;
    }


    public get vida(): number {
        return this._vida;
    }


    public get forcaAtaque(): number {
        return this._forcaAtaque;
    }


    public atacar(adversario: Jogador): void {
        adversario.receberDano(this._forcaAtaque);
        
    }


    public receberDano(valor: number): void {

        if (valor > 0) {

            if (valor > this._vida) {
                this._vida = 0;
            } else {
                this._vida -= valor;
            }
        }
    }


    public estaVivo(): boolean {
        return this._vida > 0;
    }


    public recuperarVida(valor: number): void {

        if (valor > 0) {

            if ((this._vida + valor ) >= 100) {
                this._vida = 100;
            } else {
                this._vida += valor;
            }
          
        }    
    }
}


class Guerreiro extends Jogador {
    private _bonusAtaque: number;

    constructor(id: number, nome: string, vida: number, forcaAtaque: number, bonusAtaque: number) {

        if (bonusAtaque < 0) {
            bonusAtaque = 0;
        }

        super(id, nome, vida, forcaAtaque);
        this._bonusAtaque = bonusAtaque;

    }


    public get bonusAtaque(): number {
        return this._bonusAtaque;
    }


    public set bonusAtaque(valor: number) {

        if (valor >= 0) {

            this._bonusAtaque = valor;
        }
    }


    public atacar(adversario: Jogador): void {

        super.atacar(adversario);
        adversario.receberDano(this._bonusAtaque);
       
    }
}

class Mago extends Jogador{

    private _mana: number;

    constructor(id: number, nome: string, vida: number, forcaAtaque: number,  mana: number) {

        if (mana > 100) {
            mana = 100;
        } else if (mana < 0) {
            mana = 0;
        }

        super(id, nome, vida, forcaAtaque);
        this._mana = mana;

    }

    public get mana(): number {
        return this._mana;
    }

    public atacar(adversario: Jogador): void {
        if (this._mana >= 10) {
            super.atacar(adversario);
            super.atacar(adversario);
            this._mana -= 10;
        } else {
            super.atacar(adversario);
        }

    }

    public recuperarMana(valor: number): void {


        if (valor > 0) {

            if ((this._mana + valor) >= 100) {
                this._mana = 100;
            } else {
                this._mana += valor;
            }
        } 
    }
}

class Jogo {
    private _jogadores: Jogador[];

    constructor() {

        this._jogadores = [];
    }

    consultar(id: number): Jogador | null {

        for (let jogador of this._jogadores) {
            if (jogador.id == id) {


                return jogador;
            }
        }

        return null;
    }


    incluir(jogador: Jogador): boolean {

        let existe = this.consultar(jogador.id);

        if (existe == null) {
            this._jogadores.push(jogador);
            return true;
        } else {
            return false;
        }

    }


    excluir(id: number): boolean {
        let jogador = this.consultar(id);
        let indice: number = 0;

        if (jogador != null) {

            for (let i=0; i < this._jogadores.length; i++) {
                if (this._jogadores[i] == jogador) {
                    indice = i;
                }
            }

            for (let i = indice; i< this._jogadores.length-1; i++) {
               this._jogadores[i]! = this._jogadores[i+1]!;
            }

            this._jogadores.pop();
            return true;

        } else {
            return false;
        }
        
    }

    batalhar(idAtacante: number, idAdversario: number): void {
        let atacante = this.consultar(idAtacante);
        let adversario = this.consultar(idAdversario);

        if ((atacante != null && adversario != null) && (atacante.estaVivo() && adversario.estaVivo()) && (atacante != adversario)) {
            atacante.atacar(adversario);
        }

    }

    contarJogadoresVivos(): number {
        let qtdVivos: number = 0;
    
        for (let jogador of this._jogadores) {
            if (jogador.estaVivo()) {
                qtdVivos += 1;
            }
        }

        return qtdVivos;

    }

    listarJogadoresVivos(): Jogador[] {
        let jogadoresVivos: Jogador[] = [];
    
        for (let jogador of this._jogadores) {
            if (jogador.estaVivo()) {
                jogadoresVivos.push(jogador);
            }
        }

        return jogadoresVivos;
    }

    recuperarMana(id: number, valor: number): void {
        let jogador = this.consultar(id);

        if (jogador instanceof Mago ) {
            // (<Mago> jogador).recuperarMana(valor);
            (jogador as Mago).recuperarMana(valor);
        }

    }

    consultarMaisForte(): Jogador | null {

        let jogadoresVivos = this.listarJogadoresVivos();
        if (jogadoresVivos.length === 0) {
            return null;
        }
        
        let maisForte = jogadoresVivos[0];
        for (let jogador of jogadoresVivos) {
            if (jogador!.forcaAtaque > maisForte!.forcaAtaque) {
                maisForte = jogador;
            }
        }

        return maisForte!;
    }

    public duelar(id1: number, id2: number): Jogador | null {
        let jogador1: Jogador | null = this.consultar(id1);
        let jogador2: Jogador | null = this.consultar(id2);

        if (jogador1 == null || jogador2 == null || jogador1 == jogador2) {
            return null;
        }



        while (jogador1.estaVivo() && jogador2.estaVivo() ) {
            let vida1: number = jogador1.vida;
            let vida2: number = jogador2.vida;

            this.batalhar(id1, id2) 
            if (!(jogador2.estaVivo())) {
                return jogador1;
            } 
            
            this.batalhar(id2, id1)
            if (!(jogador1.estaVivo())) {
                return jogador2;
            } 

            if (jogador1.vida == vida1 || jogador2.vida == vida2) {
                return null;
            }

        }
        return null;
       
    }
}

const jogo1: Jogo = new Jogo();

const idRepetido: Jogador = new Jogador(2, "Jogador", 100, 20)
const arthur: Jogador = new Jogador(1, "Arthur", 100, 15)
const thor: Guerreiro = new Guerreiro(2, "Thor", 100, 20, 10)
const merlin: Mago = new Mago(3, "Merlin", 100, 15, 20)

jogo1.incluir(arthur)
jogo1.incluir(thor)
jogo1.incluir(merlin)


jogo1.batalhar(1, 2)
jogo1.batalhar(2, 3)
jogo1.batalhar(3, 1)
jogo1.batalhar(3, 1)
jogo1.batalhar(3, 1)


jogo1.batalhar(2, 1)
jogo1.batalhar(1, 2)
jogo1.contarJogadoresVivos()
jogo1.listarJogadoresVivos()
jogo1.recuperarMana(3, 30)



jogo1.consultarMaisForte()
jogo1.incluir(idRepetido)
jogo1.recuperarMana(2, 50)

console.log(jogo1.listarJogadoresVivos())




/* Questões conceituais

1. Por que não foi necessário declarar novamente os atributos _id, _nome, _vida e _forcaAtaque nas
classes Guerreiro e Mago? 

>Pois ambos herdaram de sua superclasse (Jogador) tais atributos, desse modo, é possivel
reutilizar de seus comportamentos e atributos por meio da palavra reservada super.




2. A classe Guerreiro pode acessar diretamente o atributo _forcaAtaque da superclasse? Justifique.

>Não, pois as subclasses não podem acessar de modo direto um atributo privado de sua
superclasse, necessitando assim do modificador get pra sua vizualização.




3. Qual a diferença entre acessar this._forcaAtaque e this.forcaAtaque?

> O prefixo "_" refere-se diretamente ao atributo privado da superclasse, enquanto sua ausencia indica
 um acesso por meio do get, respeitando a pratica do encapsulamento.



4. Por que não foi implementado um método set para a propriedade vida?

>Pois um acesso incorreto ao seu atributo pode violar regras de negocios restritas da superclasse, como em
estar entre 0 e 100, que devem ser gerenciados dentro da classe, em exemplo no método recuperarVida().




5. Qual a finalidade da palavra reservada super() nos construtores das subclasses?

>Reaproveitar a invocação dos atributos de sua superclasse (Jogador) de modo correto e economico.





6. Qual a diferença entre utilizar super() e super.atacar()?

>Super refere-se especificamente ao uso no constructor para inicialização dos atributos, 
já no super.atacar() é utilizados nos métodos de tal superclasse referida.





7. Por que foi possível armazenar objetos das três classes em um único array do tipo Jogador[]?

>Pois toda subclasse é do tipo de sua superclasse, haja vista que possuem atributos e comportamentos em comum
(polimorfismo e herança).




8. Onde ocorre a sobrescrita de métodos no exercício?

>Nas utilizações da palavra reservada super das subclasses, em exemplo
na reescrita do método atacar() da subclasse Guerreiro(atacar com bonus) e Mago(cujo causa dobro de dano e
 consome 10 de mana)



 
9. Por que foi necessário utilizar instanceof no método recuperarMana(), mas não no método batalhar()?

>Pois apenas a subclasse Mago possui tal método, necessitando de checagem de tipo
, enquanto no método batalhar utiliza-se de comportamentos vistos da superclasse Jogador, assim cada
comportamento é realocado de acordo com suas especificações.




10. O que precisaria ser alterado na classe Jogo caso fosse criada uma nova subclasse chamada Arqueiro,
que também sobrescrevesse atacar()?

>Não haveria mudanças, pois devido ao polimorfismo, cada subclasse invoca os métodos de sua superclasse (
como na sobrescrita em atacar()) de modo válido e eficiente.

*/