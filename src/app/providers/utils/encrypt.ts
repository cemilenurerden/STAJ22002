
//Kripto işlemi için aşağıdaki kütüphaneler yüklenmeli
// npm install crypto-ts
export class CryptoService {
    private privateKey: string;
    private publicKey: string;
    private enabled: boolean;

    constructor(

    ) {
        this.publicKey = "MOBILEANKA";
        this.privateKey = "MOBILEANKA";
        this.enabled = true;
    }

    isEnabled(): boolean {
        return this.enabled;
    }

    encrypt(plaintext: string): string {
        return btoa(plaintext);//btoa(plaintext); //CryptoJS.AES.encrypt(plaintext.trim(), this.privateKey.trim()).toString();;
    }

    decrypt(cypher: string): string {
        return atob(cypher); //CryptoJS.AES.decrypt(cypher.trim(), this.privateKey.trim()).toString(CryptoJS.enc.Utf8);
    }
}