import { getStore } from '@netlify/blobs';
import { createHandler } from '../lib/bucket-handler.mjs';

// The room identifier is a randomly generated secret; no server key is exposed to the browser.
export default createHandler(()=>getStore({name:'couple-bucket-rooms',consistency:'strong'}));
