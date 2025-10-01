import { useState } from "react";
import {
    IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
    IonItem, IonLabel, IonInput, IonButton, IonCard, IonCardContent, IonButtons, IonMenuButton
} from "@ionic/react";

export default function Sumadora() {
    const [a, setA] = useState<string>("");
    const [b, setB] = useState<string>("");
    const [resultado, setResultado] = useState<number | null>(null);

    const sumar = () => {
        const n1 = Number(a), n2 = Number(b);
        if (isNaN(n1) || isNaN(n2)) {
            setResultado(null);
            return;
        }
        setResultado(n1 + n2);
    };

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar color="primary">
                    <IonButtons slot="start">
                        <IonMenuButton />
                    </IonButtons>
                    <IonTitle>Sumadora</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding">
                <IonItem>
                    <IonLabel position="stacked">Primer numero</IonLabel>
                    <IonInput type="number" value={a} onIonInput={e => setA(e.detail.value!)} />
                </IonItem>
                <IonItem>
                    <IonLabel position="stacked">Segundo numero</IonLabel>
                    <IonInput type="number" value={b} onIonInput={e => setB(e.detail.value!)} />
                </IonItem>
                <IonButton expand="block" className="ion-margin-top" onClick={sumar}>
                    Calcular
                </IonButton>

                {resultado !== null && (
                    <IonCard className="ion-margin-top">
                        <IonCardContent>
                            <h2>Resultado: {resultado}</h2>
                        </IonCardContent>
                    </IonCard>
                )}
            </IonContent>
        </IonPage>
    );
}

