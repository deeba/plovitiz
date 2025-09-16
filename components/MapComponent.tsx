"use client";

import { useEffect, useRef } from "react";
import * as atlas from "azure-maps-control";

export default function MapComponent() {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapRef.current || typeof window === "undefined") return;

    const subscriptionKey = process.env.NEXT_PUBLIC_AZURE_MAPS_KEY!;
    const map = new atlas.Map(mapRef.current, {
      center: [9.3887, 53.4656],
      zoom: 18,
      authOptions: {
        authType: "subscriptionKey",
        subscriptionKey,
      },
    });

    map.events.add("ready", () => {
      console.log("✅ Map Ready");

      const dataSource = new atlas.source.DataSource();
      map.sources.add(dataSource);

      // Example: Start marker
      dataSource.add(
        new atlas.data.Feature(
          new atlas.data.Point([9.388658, 53.46556]),
          { label: "Start" }
        )
      );

      // Example: End marker
      dataSource.add(
        new atlas.data.Feature(
          new atlas.data.Point([9.3892487, 53.4654749]),
          { label: "End" }
        )
      );

      map.layers.add([
        new atlas.layer.BubbleLayer(dataSource, null, {
          radius: 6,
          color: "#FF0000",
        }),
      ]);
    });

    return () => map.dispose();
  }, []);

  return <div ref={mapRef} style={{ width: "100%", height: "600px" }} />;
}
