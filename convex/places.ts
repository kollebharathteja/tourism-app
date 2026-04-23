import {
  mutation,
  query,
} from "./_generated/server";

import { v } from "convex/values";



// Generate upload URL
export const generateUploadUrl =
  mutation(async (ctx) => {

    return await ctx.storage
      .generateUploadUrl();

  });



// Add place
export const addPlace =
  mutation({

    args: {

      name: v.string(),

      description: v.string(),

      storageId: v.id("_storage"),

    },

    handler: async (
      ctx,
      args
    ) => {

      await ctx.db.insert(
        "places",
        {

          name: args.name,

          description:
            args.description,

          imageStorageId:
            args.storageId,

        }
      );

    },

  });




// Get places
export const getPlaces =
  query({

    handler: async (ctx) => {

      const places =
        await ctx.db
          .query("places")
          .collect();

      return Promise.all(

        places.map(
          async (place) => ({

            ...place,

            imageUrl:
              place.imageStorageId

                ? await ctx.storage.getUrl(
                    place.imageStorageId
                  )

                : null,

          })
        )

      );

    },

  });