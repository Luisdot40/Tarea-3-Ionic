import { useState } from "react";
import {
    IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
    IonItem, IonLabel, IonInput, IonButton, IonList, IonCard, IonCardContent, IonButtons, IonMenuButton
} from "@ionic/react";

export default function Tabla() {
    const [n, setN] = useState<string>("");
    const [tabla, setTabla] = useState<number[]>([]);

    const generar = () => {
        const num = Number(n);
        if (isNaN(num)) {
            setTabla([]);
            return;
        }
        setTabla(Array.from({ length: 13 }, (_, i) => (i + 1) * num));
    };

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar color="primary">
                    <IonButtons slot="start">
                        <IonMenuButton />
                    </IonButtons>
                    <IonTitle>Tabla de Multiplicar</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding">
                <IonItem>
                    <IonLabel position="stacked">Introduce un numero</IonLabel>
                    <IonInput type="number" value={n} onIonInput={e => setN((e as any).detail.value!)} />
                </IonItem>
                <IonButton expand="block" className="ion-margin-top" onClick={generar}>
                    Mostrar resultados
                </IonButton>

                {tabla.length > 0 && (
                    <IonCard className="ion-margin-top">
                        <IonCardContent>
                            <IonList>
                                {tabla.map((val, idx) => (
                                    <IonItem key={idx}>{`${idx + 1} × ${n} = ${val}`}</IonItem>
                                ))}
                            </IonList>
                        </IonCardContent>
                    </IonCard>
                )}
            </IonContent>
        </IonPage>
    );
}
