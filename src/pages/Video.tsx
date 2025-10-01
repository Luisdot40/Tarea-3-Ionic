import {
    IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButtons, IonMenuButton
} from "@ionic/react";

export default function Video() {
    const youtubeId = "xv6EHDxWekc"; 

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar color="primary">
                    <IonButtons slot="start">
                        <IonMenuButton />
                    </IonButtons>
                    <IonTitle>Experiencia</IonTitle>
                </IonToolbar>
            </IonHeader>

            <IonContent className="ion-padding">
                <IonCard>
                    <IonCardHeader>
                        <IonCardTitle>Mi experiencia realizando la tarea</IonCardTitle>
                    </IonCardHeader>
                    <IonCardContent>
                        <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, borderRadius: 12, overflow: "hidden" }}>
                            <iframe
                                src={`https://www.youtube.com/embed/${youtubeId}`}
                                title="Video de experiencia"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                                style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
                            />
                        </div>
                        <p style={{ marginTop: 12 }}>
                            En este video explico brevemente los retos y soluciones que tuve en el transcurso de desarrollar mi primera aplicacion con IONIC.
                            Espero le guste y entretenga!! 💫👍
                        </p>
                    </IonCardContent>
                </IonCard>
            </IonContent>
        </IonPage>
    );
}
