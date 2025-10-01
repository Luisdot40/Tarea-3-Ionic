import { useState } from "react";
import {
    IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
    IonItem, IonLabel, IonInput, IonButton, IonCard, IonCardContent, IonToast, IonButtons, IonMenuButton
} from "@ionic/react";
import { numeroALetras } from "../utils/numeroALetras";

export default function NumALetras() {
    const [valor, setValor] = useState<string>("");
    const [texto, setTexto] = useState<string>("");
    const [error, setError] = useState<string>("");

    const convertir = () => {
        try {
            const n = Number(valor);
            const t = numeroALetras(n);
            setTexto(t);
            setError("");
        } catch (e: any) {
            setTexto("");
            setError(e.message);
        }
    };

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar color="primary">
                    <IonButtons slot="start">
                        <IonMenuButton />
                    </IonButtons>
                    <IonTitle>Convierte de numero a letras</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding">
                <IonItem>
                    <IonLabel position="stacked">Introduce un numero del (1–1000)</IonLabel>
                    <IonInput type="number" value={valor}  onIonInput={(e) => setValor((e as CustomEvent).detail.value as string)} />
                </IonItem>
                <IonButton expand="block" className="ion-margin-top" onClick={convertir}>
                    Convertir
                </IonButton>

                {texto && (
                    <IonCard className="ion-margin-top">
                        <IonCardContent>
                            <h2>{texto}</h2>
                        </IonCardContent>
                    </IonCard>
                )}

                <IonToast isOpen={!!error} message={error} duration={2000} onDidDismiss={() => setError("")} />
            </IonContent>
        </IonPage>
    );
}
