FROM hsldevcom/infodevops-docker-base-images:1.1.0-24-node AS production

ENV WORK=/opt/mapsite
ENV NODE_ENV=production

RUN mkdir -p ${WORK} && chown node:node ${WORK}
WORKDIR ${WORK}
USER node

COPY --chown=node:node package.json package-lock.json ${WORK}/
RUN npm ci --omit=dev && npm cache clean --force

COPY --chown=node:node . ${WORK}

EXPOSE 4000

CMD ["node", "server.js"]
