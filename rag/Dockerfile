FROM node:22-alpine
WORKDIR /app/rag
COPY --chown=node:node server.mjs engine.mjs sources.mjs ./
ENV RAG_HOST=0.0.0.0 PORT=8787 NODE_ENV=production
USER node
EXPOSE 8787
HEALTHCHECK --interval=30s --timeout=5s CMD node -e "fetch('http://127.0.0.1:'+process.env.PORT+'/api/rag/health').then(r=>{if(!r.ok)process.exit(1)}).catch(()=>process.exit(1))"
CMD ["node","server.mjs"]
